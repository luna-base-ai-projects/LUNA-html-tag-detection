

/**
 * Toolbar Component - Top toolbar with tools and controls
 */

import React from 'react';
import { useCanvas } from '../hooks/useCanvas';
import { useUI } from '../hooks/useUI';
import { useUndoRedo } from '../hooks/useUndoRedo';

export const Toolbar: React.FC = () => {
  const { canvas, actions: canvasActions } = useCanvas();
  const { ui, actions: uiActions } = useUI();
  const { undo, redo, canUndo, canRedo } = useUndoRedo();

  const handleZoomIn = () => {
    canvasActions.setZoom(canvas.zoom + 10);
    uiActions.setZoomLevel(canvas.zoom + 10);
  };

  const handleZoomOut = () => {
    canvasActions.setZoom(canvas.zoom - 10);
    uiActions.setZoomLevel(canvas.zoom - 10);
  };

  const handleZoomReset = () => {
    canvasActions.setZoom(100);
    uiActions.setZoomLevel(100);
  };

  const handleToggleGrid = () => {
    canvasActions.toggleSnapToGrid();
    uiActions.toggleGrid();
  };

  const handleViewportChange = (viewport: string) => {
    uiActions.setViewportMode(viewport);
  };

  return (
    <div className="toolbar">
      {/* Tools */}
      <div className="toolbar-section">
        <button
          className={`tool-button ${ui.selectedTool === 'select' ? 'active' : ''}`}
          onClick={() => uiActions.setSelectedTool('select')}
          title="Select Tool (V)"
        >
          ↖
        </button>
        <button
          className={`tool-button ${ui.selectedTool === 'move' ? 'active' : ''}`}
          onClick={() => uiActions.setSelectedTool('move')}
          title="Move Tool (M)"
        >
          ✋
        </button>
        <button
          className={`tool-button ${ui.selectedTool === 'text' ? 'active' : ''}`}
          onClick={() => uiActions.setSelectedTool('text')}
          title="Text Tool (T)"
        >
          📝
        </button>
      </div>

      <div className="toolbar-divider" />

      {/* Undo/Redo */}
      <div className="toolbar-section">
        <button
          className="tool-button"
          onClick={undo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
        >
          ↶
        </button>
        <button
          className="tool-button"
          onClick={redo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
        >
          ↷
        </button>
      </div>

      <div className="toolbar-divider" />

      {/* Zoom Controls */}
      <div className="toolbar-section">
        <button
          className="tool-button"
          onClick={handleZoomOut}
          title="Zoom Out"
        >
          ➖
        </button>
        <span className="zoom-display">
          {Math.round(canvas.zoom)}%
        </span>
        <button
          className="tool-button"
          onClick={handleZoomIn}
          title="Zoom In"
        >
          ➕
        </button>
        <button
          className="tool-button"
          onClick={handleZoomReset}
          title="Reset Zoom"
        >
          ⌂
        </button>
      </div>

      <div className="toolbar-divider" />

      {/* Grid Toggle */}
      <div className="toolbar-section">
        <button
          className={`tool-button ${ui.showGrid ? 'active' : ''}`}
          onClick={handleToggleGrid}
          title="Toggle Grid"
        >
          ⊞
        </button>
      </div>

      <div className="toolbar-divider" />

      {/* Viewport Selector */}
      <div className="toolbar-section">
        <div className="viewport-switcher">
          <button
            className={`viewport-button ${ui.viewportMode === 'desktop' ? 'active' : ''}`}
            onClick={() => handleViewportChange('desktop')}
            title="Desktop View"
          >
            🖥️
          </button>
          <button
            className={`viewport-button ${ui.viewportMode === 'tablet' ? 'active' : ''}`}
            onClick={() => handleViewportChange('tablet')}
            title="Tablet View"
          >
            📱
          </button>
          <button
            className={`viewport-button ${ui.viewportMode === 'mobile' ? 'active' : ''}`}
            onClick={() => handleViewportChange('mobile')}
            title="Mobile View"
          >
            📱
          </button>
        </div>
      </div>

      <div className="toolbar-section" style={{ marginLeft: 'auto' }}>
        <button
          className="tool-button"
          onClick={() => uiActions.toggleSidebar()}
          title="Toggle Sidebar"
        >
          ☰
        </button>
      </div>
    </div>
  );
};
