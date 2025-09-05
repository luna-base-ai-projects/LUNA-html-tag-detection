
/**
 * Performance Helpers - Helper functions for performance monitoring and optimization
 */

export interface PerformanceMetrics {
  name: string;
  duration: number;
  startTime: number;
  endTime: number;
  memory?: {
    used: number;
    total: number;
    limit: number;
  };
}

export class PerformanceMonitor {
  private static metrics: Map<string, PerformanceMetrics[]> = new Map();
  private static activeMeasurements: Map<string, { startTime: number; memory?: number }> = new Map();

  /**
   * Start measuring performance for a specific operation
   */
  static startMeasurement(name: string): void {
    const startTime = performance.now();
    const memory = this.getMemoryUsage();
    
    this.activeMeasurements.set(name, {
      startTime,
      memory,
    });
  }

  /**
   * End measuring performance for a specific operation
   */
  static endMeasurement(name: string): PerformanceMetrics | null {
    const measurement = this.activeMeasurements.get(name);
    if (!measurement) {
      console.warn(`No active measurement found for: ${name}`);
      return null;
    }

    const endTime = performance.now();
    const duration = endTime - measurement.startTime;
    const memory = this.getMemoryUsage();

    const metrics: PerformanceMetrics = {
      name,
      duration,
      startTime: measurement.startTime,
      endTime,
      memory: measurement.memory && memory ? {
        used: memory.usedJSHeapSize - measurement.memory.usedJSHeapSize,
        total: memory.totalJSHeapSize,
        limit: memory.jsHeapSizeLimit,
      } : undefined,
    };

    // Store metrics
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    this.metrics.get(name)!.push(metrics);

    // Clean up active measurement
    this.activeMeasurements.delete(name);

    return metrics;
  }

  /**
   * Get performance metrics for a specific operation
   */
  static getMetrics(name: string): PerformanceMetrics[] {
    return this.metrics.get(name) || [];
  }

  /**
   * Get all performance metrics
   */
  static getAllMetrics(): Map<string, PerformanceMetrics[]> {
    return new Map(this.metrics);
  }

  /**
   * Get average performance for a specific operation
   */
  static getAveragePerformance(name: string): number | null {
    const metrics = this.getMetrics(name);
    if (metrics.length === 0) {
      return null;
    }

    const totalDuration = metrics.reduce((sum, metric) => sum + metric.duration, 0);
    return totalDuration / metrics.length;
  }

  /**
   * Get performance statistics for a specific operation
   */
  static getPerformanceStats(name: string): {
    count: number;
    average: number;
    min: number;
    max: number;
    total: number;
  } | null {
    const metrics = this.getMetrics(name);
    if (metrics.length === 0) {
      return null;
    }

    const durations = metrics.map(m => m.duration);
    const total = durations.reduce((sum, duration) => sum + duration, 0);
    const average = total / durations.length;
    const min = Math.min(...durations);
    const max = Math.max(...durations);

    return {
      count: metrics.length,
      average,
      min,
      max,
      total,
    };
  }

  /**
   * Clear performance metrics
   */
  static clearMetrics(name?: string): void {
    if (name) {
      this.metrics.delete(name);
    } else {
      this.metrics.clear();
    }
  }

  /**
   * Get current memory usage
   */
  private static getMemoryUsage(): PerformanceMemory | null {
    if ('memory' in performance) {
      return (performance as any).memory as PerformanceMemory;
    }
    return null;
  }

  /**
   * Measure function execution time
   */
  static measureFunction<T>(name: string, fn: () => T): T {
    this.startMeasurement(name);
    try {
      return fn();
    } finally {
      this.endMeasurement(name);
    }
  }

  /**
   * Measure async function execution time
   */
  static async measureAsyncFunction<T>(name: string, fn: () => Promise<T>): Promise<T> {
    this.startMeasurement(name);
    try {
      return await fn();
    } finally {
      this.endMeasurement(name);
    }
  }

  /**
   * Create a performance-aware wrapper for a function
   */
  static wrapFunction<T extends any[], R>(
    name: string,
    fn: (...args: T) => R
  ): (...args: T) => R {
    return (...args: T) => this.measureFunction(name, () => fn(...args));
  }

  /**
   * Create a performance-aware wrapper for an async function
   */
  static wrapAsyncFunction<T extends any[], R>(
    name: string,
    fn: (...args: T) => Promise<R>
  ): (...args: T) => Promise<R> {
    return (...args: T) => this.measureAsyncFunction(name, () => fn(...args));
  }

  /**
   * Debounce function with performance tracking
   */
  static debounce<T extends any[], R>(
    name: string,
    fn: (...args: T) => R,
    delay: number
  ): (...args: T) => void {
    let timeoutId: NodeJS.Timeout;
    
    return (...args: T) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        this.measureFunction(name, () => fn(...args));
      }, delay);
    };
  }

  /**
   * Throttle function with performance tracking
   */
  static throttle<T extends any[], R>(
    name: string,
    fn: (...args: T) => R,
    limit: number
  ): (...args: T) => void {
    let inThrottle: boolean;
    
    return (...args: T) => {
      if (!inThrottle) {
        this.measureFunction(name, () => fn(...args));
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  /**
   * Monitor component render performance
   */
  static monitorComponentRender(componentName: string): {
    startRender: () => void;
    endRender: () => void;
  } {
    const renderName = `${componentName}_render`;
    
    return {
      startRender: () => this.startMeasurement(renderName),
      endRender: () => this.endMeasurement(renderName),
    };
  }

  /**
   * Get performance report
   */
  static getPerformanceReport(): string {
    let report = '=== Performance Report ===\\n\\n';
    
    for (const [name, metrics] of this.metrics) {
      const stats = this.getPerformanceStats(name);
      if (stats) {
        report += `${name}:\\n`;
        report += `  Count: ${stats.count}\\n`;
        report += `  Average: ${stats.average.toFixed(2)}ms\\n`;
        report += `  Min: ${stats.min.toFixed(2)}ms\\n`;
        report += `  Max: ${stats.max.toFixed(2)}ms\\n`;
        report += `  Total: ${stats.total.toFixed(2)}ms\\n\\n`;
      }
    }
    
    return report;
  }

  /**
   * Export performance data
   */
  static exportPerformanceData(): {
    timestamp: string;
    metrics: Array<{
      name: string;
      measurements: PerformanceMetrics[];
      stats: ReturnType<typeof this.getPerformanceStats>;
    }>;
  } {
    return {
      timestamp: new Date().toISOString(),
      metrics: Array.from(this.metrics.entries()).map(([name, measurements]) => ({
        name,
        measurements,
        stats: this.getPerformanceStats(name),
      })),
    };
  }

  /**
   * Check if performance is degraded
   */
  static isPerformanceDegraded(name: string, threshold: number = 100): boolean {
    const average = this.getAveragePerformance(name);
    return average !== null && average > threshold;
  }

  /**
   * Get performance recommendations
   */
  static getPerformanceRecommendations(): string[] {
    const recommendations: string[] = [];
    
    for (const [name, metrics] of this.metrics) {
      const stats = this.getPerformanceStats(name);
      if (stats && stats.average > 100) {
        recommendations.push(`Consider optimizing "${name}" - average execution time is ${stats.average.toFixed(2)}ms`);
      }
      
      if (stats && stats.count > 1000 && stats.average > 50) {
        recommendations.push(`"${name}" is called frequently (${stats.count} times) - consider caching or debouncing`);
      }
    }
    
    return recommendations;
  }

  /**
   * Setup performance monitoring
   */
  static setupMonitoring(): void {
    // Monitor page load performance
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        console.log('Page Load Performance:', {
          domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
          loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
          firstPaint: navigation.responseEnd - navigation.fetchStart,
        });
      }
    });

    // Monitor long tasks
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            console.warn('Long task detected:', {
              name: entry.name,
              duration: entry.duration,
              startTime: entry.startTime,
            });
          }
        }
      });
      
      observer.observe({ entryTypes: ['longtask'] });
    }
  }

  /**
   * Cleanup performance monitoring
   */
  static cleanup(): void {
    this.clearMetrics();
    this.activeMeasurements.clear();
  }
}

/**
 * Performance utility functions
 */
export const PerformanceUtils = {
  /**
   * Create a performance marker
   */
  mark(name: string): void {
    performance.mark(name);
  },

  /**
   * Measure between two marks
   */
  measure(name: string, startMark: string, endMark: string): number {
    performance.measure(name, startMark, endMark);
    const measures = performance.getEntriesByName(name);
    return measures[measures.length - 1]?.duration || 0;
  },

  /**
   * Clear performance marks
   */
  clearMarks(name?: string): void {
    performance.clearMarks(name);
  },

  /**
   * Clear performance measures
   */
  clearMeasures(name?: string): void {
    performance.clearMeasures(name);
  },

  /**
   * Get current FPS (Frames Per Second)
   */
  getFPS(): Promise<number> {
    return new Promise((resolve) => {
      let frames = 0;
      let lastTime = performance.now();
      
      const countFrames = () => {
        frames++;
        const currentTime = performance.now();
        
        if (currentTime - lastTime >= 1000) {
          resolve(frames);
          return;
        }
        
        requestAnimationFrame(countFrames);
      };
      
      requestAnimationFrame(countFrames);
    });
  },

  /**
   * Monitor FPS over time
   */
  monitorFPS(duration: number = 5000): Promise<number[]> {
    return new Promise((resolve) => {
      const fpsValues: number[] = [];
      let frames = 0;
      let lastTime = performance.now();
      const startTime = lastTime;
      
      const countFrames = () => {
        frames++;
        const currentTime = performance.now();
        
        if (currentTime - lastTime >= 1000) {
          fpsValues.push(frames);
          frames = 0;
          lastTime = currentTime;
        }
        
        if (currentTime - startTime >= duration) {
          resolve(fpsValues);
          return;
        }
        
        requestAnimationFrame(countFrames);
      };
      
      requestAnimationFrame(countFrames);
    });
  },

  /**
   * Check if device is low-end
   */
  isLowEndDevice(): boolean {
    // Check hardware concurrency
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) {
      return true;
    }
    
    // Check device memory
    if ('deviceMemory' in navigator && (navigator as any).deviceMemory <= 4) {
      return true;
    }
    
    return false;
  },

  /**
   * Check if network is slow
   */
  isSlowNetwork(): boolean {
    const connection = (navigator as any).connection;
    if (!connection) {
      return false;
    }
    
    return (
      connection.effectiveType === 'slow-2g' ||
      connection.effectiveType === '2g' ||
      (connection.downlink && connection.downlink < 1)
    );
  },

  /**
   * Get network information
   */
  getNetworkInfo(): {
    effectiveType?: string;
    downlink?: number;
    rtt?: number;
    saveData?: boolean;
  } {
    const connection = (navigator as any).connection;
    return connection ? {
      effectiveType: connection.effectiveType,
      downlink: connection.downlink,
      rtt: connection.rtt,
      saveData: connection.saveData,
    } : {};
  },

  /**
   * Optimize based on device capabilities
   */
  getOptimizationSettings(): {
    reduceAnimations: boolean;
    reduceTransparency: boolean;
    highContrast: boolean;
    lowEndMode: boolean;
  } {
    return {
      reduceAnimations: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      reduceTransparency: window.matchMedia('(prefers-reduced-transparency: reduce)').matches,
      highContrast: window.matchMedia('(prefers-contrast: high)').matches,
      lowEndMode: this.isLowEndDevice(),
    };
  },
};
