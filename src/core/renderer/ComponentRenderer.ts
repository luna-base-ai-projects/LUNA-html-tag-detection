
/**
 * Component Renderer - Handles individual component rendering and manipulation
 */

import { IComponentRenderer } from '../interfaces';
import { ComponentProps } from '../types';

export class ComponentRenderer implements IComponentRenderer {
  private renderedComponents: Map<string, HTMLElement> = new Map();
  private selectedElement: HTMLElement | null = null;

  render(component: ComponentProps): HTMLElement {
    const element = this.createElement(component);
    this.renderedComponents.set(component.id, element);
    return element;
  }

  update(component: ComponentProps): void {
    const element = this.renderedComponents.get(component.id);
    if (!element) return;

    // Update content
    if (component.content !== undefined) {
      element.textContent = component.content;
    }

    // Update styles
    if (component.styles) {
      Object.assign(element.style, component.styles);
    }

    // Update attributes
    if (component.attributes) {
      Object.entries(component.attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
      });
    }

    // Update children
    this.updateChildren(element, component.children || []);
  }

  remove(componentId: string): void {
    const element = this.renderedComponents.get(componentId);
    if (element) {
      element.remove();
      this.renderedComponents.delete(componentId);
    }
  }

  select(componentId: string): void {
    this.deselect();
    
    const element = this.renderedComponents.get(componentId);
    if (element) {
      this.selectedElement = element;
      element.classList.add('selected');
      this.addSelectionHandles(element);
    }
  }

  deselect(): void {
    if (this.selectedElement) {
      this.selectedElement.classList.remove('selected');
      this.removeSelectionHandles(this.selectedElement);
      this.selectedElement = null;
    }
  }

  private createElement(component: ComponentProps): HTMLElement {
    const element = document.createElement(component.type);
    
    // Set basic properties
    element.id = component.id;
    element.dataset.componentType = component.type;
    element.dataset.componentName = component.name;

    // Set content
    if (component.content) {
      element.textContent = component.content;
    }

    // Set styles
    if (component.styles) {
      Object.assign(element.style, component.styles);
    }

    // Set attributes
    if (component.attributes) {
      Object.entries(component.attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
      });
    }

    // Add drag and drop capabilities
    this.addDragCapabilities(element);

    // Add children
    if (component.children) {
      this.updateChildren(element, component.children);
    }

    return element;
  }

  private updateChildren(parent: HTMLElement, children: ComponentProps[]): void {
    // Clear existing children
    parent.innerHTML = '';

    // Add new children
    children.forEach(child => {
      const childElement = this.createElement(child);
      parent.appendChild(childElement);
    });
  }

  private addDragCapabilities(element: HTMLElement): void {
    element.draggable = true;
    
    element.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData('text/plain', element.id);
      element.classList.add('dragging');
    });

    element.addEventListener('dragend', () => {
      element.classList.remove('dragging');
    });
  }

  private addSelectionHandles(element: HTMLElement): void {
    // Create resize handles
    const handles = ['nw', 'ne', 'sw', 'se'];
    
    handles.forEach(position => {
      const handle = document.createElement('div');
      handle.className = `resize-handle resize-handle-${position}`;
      handle.dataset.position = position;
      element.appendChild(handle);
    });

    // Make element selectable
    element.addEventListener('click', (e) => {
      e.stopPropagation();
      this.select(element.id);
    });
  }

  private removeSelectionHandles(element: HTMLElement): void {
    const handles = element.querySelectorAll('.resize-handle');
    handles.forEach(handle => handle.remove());
  }

  getRenderedComponent(componentId: string): HTMLElement | undefined {
    return this.renderedComponents.get(componentId);
  }

  getAllRenderedComponents(): HTMLElement[] {
    return Array.from(this.renderedComponents.values());
  }
}
