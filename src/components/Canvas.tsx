

/**
 * Canvas Component - Main canvas area for component manipulation
 */

import React, { useRef, useEffect, useCallback } from 'react';
import { useCanvas } from '../hooks/useCanvas';
import { useComponents } from '../hooks/useComponents';
import { useUI } from '../hooks/useUI';
import { useDragAndDrop } from '../hooks/useDragAndDrop';
import { useUndoRedo } from '../hooks/useUndoRedo';
import { DOMHelpers } from '../utils/domHelpers';
import { generateComponentId } from '../utils/idGenerator';
import { ComponentRenderer } from './ComponentRenderer';

export const Canvas: React.FC = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { canvas } = useCanvas();
  const { components, actions: componentActions } = useComponents();
  const { ui, actions: uiActions } = useUI();
  const { saveState } = useUndoRedo();

  const { handleDragOver, handleDrop } = useDragAndDrop({
    onDrop: (data, position) => {
      if (data.type === 'component') {
        const newComponent = {
          id: generateComponentId(),
          type: data.componentType,
          tagName: data.componentType || 'div',
          content: data.defaultContent || '',
          styles: {
            position: 'absolute',
            left: `${position.x}px`,
            top: `${position.y}px`,
            width: data.defaultWidth || '200px',
            height: data.defaultHeight || '100px',
          },
          attributes: {},
          children: [],
          parentId: null,
          position: { x: position.x, y: position.y },
          size: { width: data.defaultWidth || 200, height: data.defaultHeight || 100 },
          isVisible: true,
          isLocked: false,
        };

        componentActions.addComponent(newComponent);
        componentActions.setSelectedComponent(newComponent.id);
        saveState();
      }
    },
  });

  // Handle canvas click (deselect component)
  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (e.target === canvasRef.current) {
      componentActions.clearSelection();
    }
  }, [componentActions]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Delete key
      if (e.key === 'Delete' && components.selectedComponentIds.length > 0) {
        const selectedId = components.selectedComponentIds[0];
        componentActions.removeComponent(selectedId);
        saveState();
      }

      // Escape key
      if (e.key === 'Escape') {
        componentActions.clearSelection();
      }

      // Ctrl/Cmd + S for save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        // TODO: Implement save functionality
        console.log('Save project');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [componentActions, components.selectedComponentIds, saveState]);

  // Apply zoom and pan transformations
  const getTransformStyle = (): React.CSSProperties => {
    return {
      transform: `scale(${canvas.zoom / 100}) translate(${canvas.panPosition.x}px, ${canvas.panPosition.y}px)`,
      transformOrigin: '0 0',
    };
  };

  return (
    <div className="canvas-container">
      <div
        ref={canvasRef}
        className="canvas"
        style={getTransformStyle()}
        onClick={handleCanvasClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {Object.values(components.components).map((component) => (
          <ComponentRenderer
            key={component.id}
            component={component}
            isSelected={components.selectedComponentIds.includes(component.id)}
            onSelect={() => componentActions.setSelectedComponent(component.id)}
            onUpdate={(updates) => {
              componentActions.updateComponent(component.id, updates);
              saveState();
            }}
            onRemove={() => {
              componentActions.removeComponent(component.id);
              saveState();
            }}
          />
        ))}
      </div>
    </div>
  );
};
