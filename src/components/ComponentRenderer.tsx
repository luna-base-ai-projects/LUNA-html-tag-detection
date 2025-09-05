

/**
 * ComponentRenderer - Renders individual components on the canvas
 */

import React, { useRef, useEffect, useCallback } from 'react';
import type { Component } from '../store/slices/componentsSlice';

interface ComponentRendererProps {
  component: Component;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<Component>) => void;
  onRemove: () => void;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({
  component,
  isSelected,
  onSelect,
  onUpdate,
  onRemove,
}) => {
  const componentRef = useRef<HTMLDivElement>(null);

  // Handle component selection
  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect();
  }, [onSelect]);

  // Apply styles to component
  const getComponentStyle = (): React.CSSProperties => {
    return {
      position: component.styles.position as any,
      left: component.styles.left,
      top: component.styles.top,
      width: component.styles.width,
      height: component.styles.height,
      border: isSelected ? '2px solid #007bff' : '1px solid #ddd',
      backgroundColor: component.styles.backgroundColor || '#ffffff',
      color: component.styles.color || '#000000',
      fontSize: component.styles.fontSize || '14px',
      fontFamily: component.styles.fontFamily || 'Arial, sans-serif',
      cursor: 'move',
      userSelect: 'none',
      overflow: 'hidden',
    };
  };

  // Render component content based on type
  const renderContent = () => {
    if (component.type === 'text' || component.tagName === 'p') {
      return component.content || 'Text Component';
    }
    
    if (component.type === 'heading' || component.tagName === 'h1') {
      return component.content || 'Heading';
    }
    
    if (component.type === 'button' || component.tagName === 'button') {
      return component.content || 'Button';
    }
    
    if (component.type === 'image' || component.tagName === 'img') {
      return (
        <img 
          src={component.attributes.src || 'https://via.placeholder.com/200x100'} 
          alt={component.attributes.alt || 'Placeholder'}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      );
    }
    
    return component.content || 'Component';
  };

  return (
    <div
      ref={componentRef}
      data-component-id={component.id}
      style={getComponentStyle()}
      onClick={handleClick}
      className={`component ${isSelected ? 'selected' : ''}`}
    >
      {component.tagName === 'div' || !component.tagName ? (
        <div style={{ width: '100%', height: '100%', padding: '8px' }}>
          {renderContent()}
        </div>
      ) : (
        React.createElement(component.tagName || 'div', {
          style: { width: '100%', height: '100%', padding: '8px' },
          ...component.attributes,
        }, renderContent())
      )}
      
      {isSelected && (
        <div
          style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '16px',
            height: '16px',
            backgroundColor: '#dc3545',
            color: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            cursor: 'pointer',
            border: '1px solid #fff',
          }}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="Remove component"
        >
          ×
        </div>
      )}
    </div>
  );
};
