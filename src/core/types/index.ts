
/**
 * Core Types for GrapesJS Re-implementation
 */

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Rect extends Point, Size {}

export interface ComponentProps {
  id: string;
  type: string;
  name: string;
  content?: string;
  styles?: ComponentStyles;
  attributes?: Record<string, string>;
  children?: ComponentProps[];
}

export interface ComponentStyles {
  [property: string]: string | number;
}

export interface CanvasState {
  zoom: number;
  pan: Point;
  gridSize: number;
  snapToGrid: boolean;
  selectedComponentId: string | null;
  components: ComponentProps[];
}

export interface ProjectState {
  id: string;
  name: string;
  canvas: CanvasState;
  lastSaved: Date;
  version: number;
}

export interface PluginConfig {
  name: string;
  version: string;
  dependencies?: string[];
  init?: (api: any) => void;
  destroy?: () => void;
}

export interface ViewportMode {
  id: string;
  name: string;
  width: number;
  height: number;
  icon: string;
}

export interface StyleProperty {
  name: string;
  type: 'text' | 'number' | 'color' | 'select' | 'boolean';
  label: string;
  defaultValue?: any;
  options?: Array<{ value: any; label: string }>;
  min?: number;
  max?: number;
  step?: number;
}

export interface ComponentDefinition {
  type: string;
  name: string;
  category: string;
  icon: string;
  defaultContent?: string;
  defaultStyles?: ComponentStyles;
  properties: StyleProperty[];
  isContainer?: boolean;
  canHaveChildren?: boolean;
}
