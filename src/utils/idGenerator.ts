
/**
 * ID Generator - Generates unique IDs for components and other entities
 */

export class IDGenerator {
  private static componentCounter = 0;
  private static projectCounter = 0;
  private static notificationCounter = 0;

  static generateComponentId(): string {
    return `component_${++this.componentCounter}_${Date.now()}`;
  }

  static generateProjectId(): string {
    return `project_${++this.projectCounter}_${Date.now()}`;
  }

  static generateNotificationId(): string {
    return `notification_${++this.notificationCounter}_${Date.now()}`;
  }

  static generateId(prefix: string = 'id'): string {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  static resetCounters(): void {
    this.componentCounter = 0;
    this.projectCounter = 0;
    this.notificationCounter = 0;
  }
}

// Convenience functions
export const generateComponentId = () => IDGenerator.generateComponentId();
export const generateProjectId = () => IDGenerator.generateProjectId();
export const generateNotificationId = () => IDGenerator.generateNotificationId();
export const generateId = (prefix?: string) => IDGenerator.generateId(prefix);
