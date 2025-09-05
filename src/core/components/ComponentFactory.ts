
/**
 * Component Factory - Creates and manages component instances
 */

import { IComponentFactory } from '../interfaces';
import { ComponentProps, ComponentDefinition } from '../types';

export class ComponentFactory implements IComponentFactory {
  private componentDefinitions: Map<string, ComponentDefinition> = new Map();
  private componentCounter: number = 0;

  registerComponent(definition: ComponentDefinition): void {
    this.componentDefinitions.set(definition.type, definition);
  }

  createComponent(type: string, props?: Partial<ComponentProps>): ComponentProps {
    const definition = this.componentDefinitions.get(type);
    if (!definition) {
      throw new Error(`Component type '${type}' is not registered`);
    }

    const componentId = this.generateComponentId();
    
    const component: ComponentProps = {
      id: componentId,
      type: definition.type,
      name: props?.name || definition.name,
      content: props?.content || definition.defaultContent || '',
      styles: {
        ...definition.defaultStyles,
        ...props?.styles
      },
      attributes: props?.attributes || {},
      children: props?.children || []
    };

    return component;
  }

  cloneComponent(component: ComponentProps): ComponentProps {
    const clonedComponent: ComponentProps = {
      ...component,
      id: this.generateComponentId(),
      children: component.children ? component.children.map(child => this.cloneComponent(child)) : []
    };

    return clonedComponent;
  }

  validateComponent(component: ComponentProps): boolean {
    // Check required fields
    if (!component.id || !component.type || !component.name) {
      return false;
    }

    // Check if component type is registered
    if (!this.componentDefinitions.has(component.type)) {
      return false;
    }

    // Validate children recursively
    if (component.children) {
      return component.children.every(child => this.validateComponent(child));
    }

    return true;
  }

  getComponentDefinition(type: string): ComponentDefinition | undefined {
    return this.componentDefinitions.get(type);
  }

  getAllComponentDefinitions(): ComponentDefinition[] {
    return Array.from(this.componentDefinitions.values());
  }

  unregisterComponent(type: string): boolean {
    return this.componentDefinitions.delete(type);
  }

  hasComponent(type: string): boolean {
    return this.componentDefinitions.has(type);
  }

  getComponentCategories(): string[] {
    const categories = new Set<string>();
    this.componentDefinitions.forEach(definition => {
      if (definition.category) {
        categories.add(definition.category);
      }
    });
    return Array.from(categories);
  }

  getComponentsByCategory(category: string): ComponentDefinition[] {
    return Array.from(this.componentDefinitions.values())
      .filter(definition => definition.category === category);
  }

  isContainer(type: string): boolean {
    const definition = this.componentDefinitions.get(type);
    return definition?.isContainer || false;
  }

  canHaveChildren(type: string): boolean {
    const definition = this.componentDefinitions.get(type);
    return definition?.canHaveChildren || false;
  }

  private generateComponentId(): string {
    return `component_${++this.componentCounter}_${Date.now()}`;
  }

  // Batch operations
  createComponents(components: Array<{ type: string; props?: Partial<ComponentProps> }>): ComponentProps[] {
    return components.map(({ type, props }) => this.createComponent(type, props));
  }

  validateComponents(components: ComponentProps[]): boolean {
    return components.every(component => this.validateComponent(component));
  }

  // Component presets
  createPreset(presetName: string, components: ComponentProps[]): void {
    // This could be extended to save component presets
    console.log(`Preset '${presetName}' created with ${components.length} components`);
  }

  // Component templates
  getTemplate(templateName: string): ComponentProps[] | undefined {
    // This could be extended to provide component templates
    return undefined;
  }
}
