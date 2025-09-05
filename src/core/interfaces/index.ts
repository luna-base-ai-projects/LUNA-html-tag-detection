
/**
 * Core Interfaces for GrapesJS Re-implementation
 */

import { ComponentProps, CanvasState, PluginConfig, ViewportMode } from '../types';

export interface ICanvasRenderer {
  render(canvas: CanvasState): void;
  clear(): void;
  zoom(factor: number): void;
  pan(delta: { x: number; y: number }): void;
  setGridSize(size: number): void;
  setSnapToGrid(enabled: boolean): void;
}

export interface IComponentRenderer {
  render(component: ComponentProps): HTMLElement;
  update(component: ComponentProps): void;
  remove(componentId: string): void;
  select(componentId: string): void;
  deselect(): void;
}

export interface IViewportManager {
  getCurrentMode(): ViewportMode;
  setMode(modeId: string): void;
  getAvailableModes(): ViewportMode[];
  addCustomMode(mode: ViewportMode): void;
}

export interface IComponentFactory {
  createComponent(type: string, props?: Partial<ComponentProps>): ComponentProps;
  cloneComponent(component: ComponentProps): ComponentProps;
  validateComponent(component: ComponentProps): boolean;
}

export interface IComponentRegistry {
  registerComponent(definition: any): void;
  getComponent(type: string): any | undefined;
  getAllComponents(): Array<any>;
  unregisterComponent(type: string): void;
}

export interface IPropertyManager {
  getProperties(componentType: string): Array<any>;
  updateProperty(componentId: string, property: string, value: any): void;
  getPropertyValue(componentId: string, property: string): any;
}

export interface IStyleManager {
  applyStyles(componentId: string, styles: Record<string, any>): void;
  getStyles(componentId: string): Record<string, any>;
  generateCSS(): string;
  resetStyles(componentId: string): void;
}

export interface ICSSGenerator {
  generate(component: ComponentProps): string;
  generateGlobal(): string;
  minify(css: string): string;
  validate(css: string): boolean;
}

export interface IThemeProvider {
  setTheme(theme: any): void;
  getCurrentTheme(): any;
  getThemeProperty(property: string): any;
  registerTheme(name: string, theme: any): void;
}

export interface IPluginManager {
  registerPlugin(config: PluginConfig): void;
  unregisterPlugin(name: string): void;
  getPlugin(name: string): PluginConfig | undefined;
  getAllPlugins(): PluginConfig[];
  enablePlugin(name: string): void;
  disablePlugin(name: string): void;
}

export interface IEventBus {
  on(event: string, callback: Function): void;
  off(event: string, callback: Function): void;
  emit(event: string, data?: any): void;
  once(event: string, callback: Function): void;
  removeAllListeners(event?: string): void;
}

export interface IAPIGateway {
  registerMethod(name: string, method: Function): void;
  callMethod(name: string, ...args: any[]): any;
  hasMethod(name: string): boolean;
  getMethods(): string[];
}
