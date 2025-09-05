
/**
 * Viewport Manager - Manages different viewport modes (desktop, tablet, mobile)
 */

import { IViewportManager } from '../interfaces';
import { ViewportMode } from '../types';

export class ViewportManager implements IViewportManager {
  private currentMode: ViewportMode;
  private availableModes: Map<string, ViewportMode> = new Map();
  private callbacks: Array<(mode: ViewportMode) => void> = [];

  constructor() {
    // Initialize with default viewport modes
    this.initializeDefaultModes();
    this.currentMode = this.availableModes.get('desktop')!;
  }

  private initializeDefaultModes(): void {
    const defaultModes: ViewportMode[] = [
      {
        id: 'desktop',
        name: 'Desktop',
        width: 1920,
        height: 1080,
        icon: '🖥️'
      },
      {
        id: 'tablet',
        name: 'Tablet',
        width: 768,
        height: 1024,
        icon: '📱'
      },
      {
        id: 'mobile',
        name: 'Mobile',
        width: 375,
        height: 812,
        icon: '📱'
      }
    ];

    defaultModes.forEach(mode => {
      this.availableModes.set(mode.id, mode);
    });
  }

  getCurrentMode(): ViewportMode {
    return { ...this.currentMode };
  }

  setMode(modeId: string): void {
    const mode = this.availableModes.get(modeId);
    if (mode && mode.id !== this.currentMode.id) {
      this.currentMode = mode;
      this.notifyCallbacks();
    }
  }

  getAvailableModes(): ViewportMode[] {
    return Array.from(this.availableModes.values());
  }

  addCustomMode(mode: ViewportMode): void {
    this.availableModes.set(mode.id, mode);
  }

  removeCustomMode(modeId: string): void {
    if (['desktop', 'tablet', 'mobile'].includes(modeId)) {
      throw new Error('Cannot remove default viewport modes');
    }
    this.availableModes.delete(modeId);
  }

  onModeChange(callback: (mode: ViewportMode) => void): void {
    this.callbacks.push(callback);
  }

  offModeChange(callback: (mode: ViewportMode) => void): void {
    const index = this.callbacks.indexOf(callback);
    if (index > -1) {
      this.callbacks.splice(index, 1);
    }
  }

  private notifyCallbacks(): void {
    this.callbacks.forEach(callback => callback(this.currentMode));
  }

  // Utility methods for responsive design
  isMobile(): boolean {
    return this.currentMode.id === 'mobile';
  }

  isTablet(): boolean {
    return this.currentMode.id === 'tablet';
  }

  isDesktop(): boolean {
    return this.currentMode.id === 'desktop';
  }

  getBreakpoint(): string {
    if (this.isMobile()) return 'mobile';
    if (this.isTablet()) return 'tablet';
    return 'desktop';
  }

  // Get CSS media query for current viewport
  getMediaQuery(): string {
    const { width } = this.currentMode;
    return `(max-width: ${width}px)`;
  }

  // Check if current viewport matches a specific mode
  matchesMode(modeId: string): boolean {
    return this.currentMode.id === modeId;
  }

  // Get viewport dimensions
  getDimensions(): { width: number; height: number } {
    return {
      width: this.currentMode.width,
      height: this.currentMode.height
    };
  }

  // Scale factor relative to desktop
  getScaleFactor(): number {
    const desktopWidth = this.availableModes.get('desktop')!.width;
    return this.currentMode.width / desktopWidth;
  }
}
