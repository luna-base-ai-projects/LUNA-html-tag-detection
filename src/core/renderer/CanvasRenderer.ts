
/**
 * Canvas Renderer - Handles the main canvas rendering and viewport management
 */

import { ICanvasRenderer } from '../interfaces';
import { CanvasState, Point } from '../types';

export class CanvasRenderer implements ICanvasRenderer {
  private canvas: HTMLDivElement | null = null;
  private state: CanvasState;
  private scale: number = 1;

  constructor(initialState: CanvasState) {
    this.state = initialState;
  }

  initialize(canvasElement: HTMLDivElement): void {
    this.canvas = canvasElement;
    this.render(this.state);
  }

  render(canvas: CanvasState): void {
    if (!this.canvas) return;

    this.state = canvas;
    this.scale = canvas.zoom / 100;

    // Apply canvas transformations
    this.canvas.style.transform = `scale(${this.scale}) translate(${canvas.pan.x}px, ${canvas.pan.y}px)`;
    
    // Update grid if enabled
    if (canvas.snapToGrid) {
      this.updateGrid(canvas.gridSize);
    }

    // Render all components
    this.renderComponents();
  }

  clear(): void {
    if (!this.canvas) return;
    this.canvas.innerHTML = '';
  }

  zoom(factor: number): void {
    const newZoom = Math.max(25, Math.min(400, this.state.zoom + factor));
    this.state.zoom = newZoom;
    this.render(this.state);
  }

  pan(delta: { x: number; y: number }): void {
    this.state.pan.x += delta.x;
    this.state.pan.y += delta.y;
    this.render(this.state);
  }

  setGridSize(size: number): void {
    this.state.gridSize = size;
    if (this.state.snapToGrid) {
      this.updateGrid(size);
    }
  }

  setSnapToGrid(enabled: boolean): void {
    this.state.snapToGrid = enabled;
    if (enabled) {
      this.updateGrid(this.state.gridSize);
    } else {
      this.removeGrid();
    }
  }

  private renderComponents(): void {
    // This will be implemented when we have the component system
    // For now, it's a placeholder for component rendering
  }

  private updateGrid(size: number): void {
    if (!this.canvas) return;
    
    // Create or update grid background
    const gridSize = size * this.scale;
    this.canvas.style.backgroundImage = `
      linear-gradient(to right, #e0e0e0 1px, transparent 1px),
      linear-gradient(to bottom, #e0e0e0 1px, transparent 1px)
    `;
    this.canvas.style.backgroundSize = `${gridSize}px ${gridSize}px`;
  }

  private removeGrid(): void {
    if (!this.canvas) return;
    this.canvas.style.backgroundImage = 'none';
  }

  getState(): CanvasState {
    return { ...this.state };
  }

  setState(newState: Partial<CanvasState>): void {
    this.state = { ...this.state, ...newState };
    this.render(this.state);
  }
}
