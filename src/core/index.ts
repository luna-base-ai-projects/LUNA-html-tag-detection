
/**
 * Core Module Architecture - GrapesJS Re-implementation
 * 
 * This module provides the foundational architecture for the visual web page builder,
 * including the renderer engine, component system, style engine, and plugin system.
 */

// Core Types
export * from './types';

// Renderer Engine
export * from './renderer/CanvasRenderer';
export * from './renderer/ComponentRenderer';
export * from './renderer/ViewportManager';

// Component System
export * from './components/ComponentFactory';
export * from './components/ComponentRegistry';
export * from './components/PropertyManager';

// Style Engine
export * from './styles/StyleManager';
export * from './styles/CSSGenerator';
export * from './styles/ThemeProvider';

// Plugin System
export * from './plugins/PluginManager';
export * from './plugins/EventBus';
export * from './plugins/APIGateway';

// Core Interfaces
export * from './interfaces';
