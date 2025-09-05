
/**
 * Component Registry - Manages registered component types and their metadata
 */

import { IComponentRegistry } from '../interfaces';
import { ComponentDefinition } from '../types';

export class ComponentRegistry implements IComponentRegistry {
  private components: Map<string, ComponentDefinition> = new Map();
  private categories: Map<string, Set<string>> = new Map();

  registerComponent(definition: ComponentDefinition): void {
    // Validate component definition
    if (!this.validateDefinition(definition)) {
      throw new Error(`Invalid component definition for '${definition.type}'`);
    }

    // Register the component
    this.components.set(definition.type, definition);

    // Add to category
    if (definition.category) {
      if (!this.categories.has(definition.category)) {
        this.categories.set(definition.category, new Set());
      }
      this.categories.get(definition.category)!.add(definition.type);
    }

    console.log(`Component '${definition.type}' registered successfully`);
  }

  getComponent(type: string): ComponentDefinition | undefined {
    return this.components.get(type);
  }

  getAllComponents(): ComponentDefinition[] {
    return Array.from(this.components.values());
  }

  unregisterComponent(type: string): void {
    const component = this.components.get(type);
    if (!component) {
      return;
    }

    // Remove from components map
    this.components.delete(type);

    // Remove from category
    if (component.category) {
      const categoryComponents = this.categories.get(component.category);
      if (categoryComponents) {
        categoryComponents.delete(type);
        if (categoryComponents.size === 0) {
          this.categories.delete(component.category);
        }
      }
    }

    console.log(`Component '${type}' unregistered successfully`);
  }

  private validateDefinition(definition: ComponentDefinition): boolean {
    // Check required fields
    if (!definition.type || !definition.name || !definition.properties) {
      return false;
    }

    // Check for duplicate type
    if (this.components.has(definition.type)) {
      return false;
    }

    // Validate properties
    if (!Array.isArray(definition.properties)) {
      return false;
    }

    // Validate each property
    for (const property of definition.properties) {
      if (!property.name || !property.type || !property.label) {
        return false;
      }

      // Validate property type
      const validTypes = ['text', 'number', 'color', 'select', 'boolean'];
      if (!validTypes.includes(property.type)) {
        return false;
      }

      // Validate select options
      if (property.type === 'select' && (!property.options || property.options.length === 0)) {
        return false;
      }

      // Validate number constraints
      if (property.type === 'number') {
        if (property.min !== undefined && property.max !== undefined && property.min > property.max) {
          return false;
        }
      }
    }

    return true;
  }

  // Category management
  getCategories(): string[] {
    return Array.from(this.categories.keys());
  }

  getComponentsByCategory(category: string): ComponentDefinition[] {
    const componentTypes = this.categories.get(category);
    if (!componentTypes) {
      return [];
    }

    return Array.from(componentTypes)
      .map(type => this.components.get(type))
      .filter(Boolean) as ComponentDefinition[];
  }

  hasCategory(category: string): boolean {
    return this.categories.has(category);
  }

  // Search functionality
  searchComponents(query: string): ComponentDefinition[] {
    const lowerQuery = query.toLowerCase();
    
    return Array.from(this.components.values()).filter(component => {
      return (
        component.name.toLowerCase().includes(lowerQuery) ||
        component.type.toLowerCase().includes(lowerQuery) ||
        component.category?.toLowerCase().includes(lowerQuery) ||
        component.properties.some(prop => 
          prop.name.toLowerCase().includes(lowerQuery) ||
          prop.label.toLowerCase().includes(lowerQuery)
        )
      );
    });
  }

  // Component statistics
  getComponentCount(): number {
    return this.components.size;
  }

  getCategoryCount(): number {
    return this.categories.size;
  }

  getComponentStats(): {
    total: number;
    byCategory: Record<string, number>;
    byType: Record<string, number>;
  } {
    const byCategory: Record<string, number> = {};
    const byType: Record<string, number> = {};

    // Count by category
    this.categories.forEach((components, category) => {
      byCategory[category] = components.size;
    });

    // Count by type
    this.components.forEach((component, type) => {
      byType[type] = 1; // Each type appears once
    });

    return {
      total: this.components.size,
      byCategory,
      byType
    };
  }

  // Export/Import functionality
  exportRegistry(): string {
    const data = {
      components: Array.from(this.components.entries()),
      categories: Array.from(this.categories.entries()).map(([category, types]) => [
        category,
        Array.from(types)
      ])
    };
    return JSON.stringify(data, null, 2);
  }

  importRegistry(jsonData: string): void {
    try {
      const data = JSON.parse(jsonData);
      
      // Clear existing registry
      this.components.clear();
      this.categories.clear();

      // Import components
      data.components.forEach(([type, definition]: [string, ComponentDefinition]) => {
        this.components.set(type, definition);
      });

      // Import categories
      data.categories.forEach(([category, types]: [string, string[]]) => {
        this.categories.set(category, new Set(types));
      });

      console.log('Registry imported successfully');
    } catch (error) {
      throw new Error(`Failed to import registry: ${error}`);
    }
  }

  // Validation utilities
  isComponentRegistered(type: string): boolean {
    return this.components.has(type);
  }

  getComponentPropertyNames(type: string): string[] {
    const component = this.components.get(type);
    return component ? component.properties.map(prop => prop.name) : [];
  }

  hasProperty(type: string, propertyName: string): boolean {
    const component = this.components.get(type);
    return component ? component.properties.some(prop => prop.name === propertyName) : false;
  }
}
