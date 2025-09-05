
/**
 * Plugin Manager - Manages plugin lifecycle and registration
 */

import { IPluginManager } from '../interfaces';
import { PluginConfig } from '../types';
import { EventBus } from './EventBus';
import { APIGateway } from './APIGateway';

export class PluginManager implements IPluginManager {
  private plugins: Map<string, PluginConfig> = new Map();
  private activePlugins: Set<string> = new Set();
  private eventBus: EventBus;
  private apiGateway: APIGateway;

  constructor(eventBus: EventBus, apiGateway: APIGateway) {
    this.eventBus = eventBus;
    this.apiGateway = apiGateway;
  }

  registerPlugin(config: PluginConfig): void {
    if (this.plugins.has(config.name)) {
      throw new Error(`Plugin '${config.name}' is already registered`);
    }

    // Validate plugin configuration
    if (!this.validatePluginConfig(config)) {
      throw new Error(`Invalid plugin configuration for '${config.name}'`);
    }

    // Check dependencies
    if (config.dependencies) {
      for (const dependency of config.dependencies) {
        if (!this.plugins.has(dependency)) {
          throw new Error(`Plugin '${config.name}' requires '${dependency}' but it's not registered`);
        }
      }
    }

    this.plugins.set(config.name, config);
    
    // Register plugin API methods
    this.registerPluginAPI(config);
    
    // Emit plugin registered event
    this.eventBus.emit('plugin:registered', { plugin: config });
    
    console.log(`Plugin '${config.name}' registered successfully`);
  }

  unregisterPlugin(name: string): void {
    const plugin = this.plugins.get(name);
    if (!plugin) {
      return;
    }

    // Check if plugin is active
    if (this.activePlugins.has(name)) {
      this.disablePlugin(name);
    }

    // Remove plugin API methods
    this.unregisterPluginAPI(plugin);

    // Remove plugin
    this.plugins.delete(name);

    // Emit plugin unregistered event
    this.eventBus.emit('plugin:unregistered', { pluginName: name });
    
    console.log(`Plugin '${name}' unregistered successfully`);
  }

  getPlugin(name: string): PluginConfig | undefined {
    return this.plugins.get(name);
  }

  getAllPlugins(): PluginConfig[] {
    return Array.from(this.plugins.values());
  }

  enablePlugin(name: string): void {
    const plugin = this.plugins.get(name);
    if (!plugin) {
      throw new Error(`Plugin '${name}' is not registered`);
    }

    if (this.activePlugins.has(name)) {
      return; // Plugin already enabled
    }

    // Enable dependencies first
    if (plugin.dependencies) {
      for (const dependency of plugin.dependencies) {
        if (!this.activePlugins.has(dependency)) {
          this.enablePlugin(dependency);
        }
      }
    }

    try {
      // Initialize plugin
      if (plugin.init) {
        plugin.init(this.apiGateway);
      }

      this.activePlugins.add(name);
      
      // Emit plugin enabled event
      this.eventBus.emit('plugin:enabled', { plugin });
      
      console.log(`Plugin '${name}' enabled successfully`);
    } catch (error) {
      throw new Error(`Failed to enable plugin '${name}': ${error}`);
    }
  }

  disablePlugin(name: string): void {
    const plugin = this.plugins.get(name);
    if (!plugin) {
      throw new Error(`Plugin '${name}' is not registered`);
    }

    if (!this.activePlugins.has(name)) {
      return; // Plugin already disabled
    }

    // Check if other active plugins depend on this one
    const dependentPlugins = this.getDependentPlugins(name);
    if (dependentPlugins.length > 0) {
      throw new Error(`Cannot disable plugin '${name}' because it's required by: ${dependentPlugins.join(', ')}`);
    }

    try {
      // Destroy plugin
      if (plugin.destroy) {
        plugin.destroy();
      }

      this.activePlugins.delete(name);
      
      // Emit plugin disabled event
      this.eventBus.emit('plugin:disabled', { plugin });
      
      console.log(`Plugin '${name}' disabled successfully`);
    } catch (error) {
      throw new Error(`Failed to disable plugin '${name}': ${error}`);
    }
  }

  private validatePluginConfig(config: PluginConfig): boolean {
    // Check required fields
    if (!config.name || !config.version) {
      return false;
    }

    // Validate name format
    if (!/^[a-z][a-z0-9-]*$/.test(config.name)) {
      return false;
    }

    // Validate version format (semantic versioning)
    if (!/^\d+\.\d+\.\d+$/.test(config.version)) {
      return false;
    }

    // Validate dependencies
    if (config.dependencies) {
      if (!Array.isArray(config.dependencies)) {
        return false;
      }
      
      for (const dependency of config.dependencies) {
        if (!/^[a-z][a-z0-9-]*$/.test(dependency)) {
          return false;
        }
      }
    }

    return true;
  }

  private registerPluginAPI(plugin: PluginConfig): void {
    // Create plugin API namespace
    const apiNamespace = `plugin.${plugin.name}`;
    
    // Register basic plugin methods
    this.apiGateway.registerMethod(`${apiNamespace}.enable`, () => this.enablePlugin(plugin.name));
    this.apiGateway.registerMethod(`${apiNamespace}.disable`, () => this.disablePlugin(plugin.name));
    this.apiGateway.registerMethod(`${apiNamespace}.getConfig`, () => plugin);
    this.apiGateway.registerMethod(`${apiNamespace}.isEnabled`, () => this.activePlugins.has(plugin.name));
  }

  private unregisterPluginAPI(plugin: PluginConfig): void {
    const apiNamespace = `plugin.${plugin.name}`;
    
    // Remove plugin methods
    this.apiGateway.registerMethod(`${apiNamespace}.enable`, null);
    this.apiGateway.registerMethod(`${apiNamespace}.disable`, null);
    this.apiGateway.registerMethod(`${apiNamespace}.getConfig`, null);
    this.apiGateway.registerMethod(`${apiNamespace}.isEnabled`, null);
  }

  private getDependentPlugins(pluginName: string): string[] {
    const dependents: string[] = [];
    
    for (const [name, plugin] of this.plugins) {
      if (plugin.dependencies && plugin.dependencies.includes(pluginName)) {
        dependents.push(name);
      }
    }
    
    return dependents;
  }

  // Plugin management utilities
  isPluginEnabled(name: string): boolean {
    return this.activePlugins.has(name);
  }

  getEnabledPlugins(): PluginConfig[] {
    return Array.from(this.activePlugins).map(name => this.plugins.get(name)!);
  }

  getDisabledPlugins(): PluginConfig[] {
    return Array.from(this.plugins.values()).filter(plugin => !this.activePlugins.has(plugin.name));
  }

  getPluginDependencies(name: string): string[] {
    const plugin = this.plugins.get(name);
    return plugin?.dependencies || [];
  }

  getPluginDependents(name: string): string[] {
    return this.getDependentPlugins(name);
  }

  // Plugin validation
  canEnablePlugin(name: string): boolean {
    const plugin = this.plugins.get(name);
    if (!plugin) {
      return false;
    }

    // Check if already enabled
    if (this.activePlugins.has(name)) {
      return false;
    }

    // Check dependencies
    if (plugin.dependencies) {
      for (const dependency of plugin.dependencies) {
        if (!this.plugins.has(dependency)) {
          return false;
        }
      }
    }

    return true;
  }

  canDisablePlugin(name: string): boolean {
    const plugin = this.plugins.get(name);
    if (!plugin) {
      return false;
    }

    // Check if already disabled
    if (!this.activePlugins.has(name)) {
      return false;
    }

    // Check dependents
    const dependents = this.getDependentPlugins(name);
    return dependents.length === 0;
  }

  // Plugin statistics
  getPluginCount(): number {
    return this.plugins.size;
  }

  getEnabledPluginCount(): number {
    return this.activePlugins.size;
  }

  getDisabledPluginCount(): number {
    return this.plugins.size - this.activePlugins.size;
  }

  // Batch operations
  enablePlugins(names: string[]): void {
    names.forEach(name => {
      try {
        this.enablePlugin(name);
      } catch (error) {
        console.error(`Failed to enable plugin '${name}': ${error}`);
      }
    });
  }

  disablePlugins(names: string[]): void {
    names.forEach(name => {
      try {
        this.disablePlugin(name);
      } catch (error) {
        console.error(`Failed to disable plugin '${name}': ${error}`);
      }
    });
  }

  // Plugin lifecycle events
  onPluginRegistered(callback: (plugin: PluginConfig) => void): void {
    this.eventBus.on('plugin:registered', callback);
  }

  onPluginUnregistered(callback: (pluginName: string) => void): void {
    this.eventBus.on('plugin:unregistered', callback);
  }

  onPluginEnabled(callback: (plugin: PluginConfig) => void): void {
    this.eventBus.on('plugin:enabled', callback);
  }

  onPluginDisabled(callback: (plugin: PluginConfig) => void): void {
    this.eventBus.on('plugin:disabled', callback);
  }
}
