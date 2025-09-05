

/**
 * ComponentLibrary - Library of draggable components for the canvas
 */

import React from 'react';
import { useDragAndDrop } from '../hooks/useDragAndDrop';

interface ComponentTemplate {
  id: string;
  name: string;
  type: string;
  tagName: string;
  defaultContent: string;
  defaultWidth: number;
  defaultHeight: number;
  icon: string;
  description: string;
  properties?: Record<string, any>;
}

const componentTemplates: ComponentTemplate[] = [
  {
    id: 'text',
    name: 'Text',
    type: 'text',
    tagName: 'p',
    defaultContent: 'Sample text content',
    defaultWidth: 200,
    defaultHeight: 50,
    icon: '📝',
    description: 'Add text content to your page',
  },
  {
    id: 'heading',
    name: 'Heading',
    type: 'heading',
    tagName: 'h1',
    defaultContent: 'Heading Title',
    defaultWidth: 300,
    defaultHeight: 60,
    icon: '📋',
    description: 'Add a heading to your page',
  },
  {
    id: 'button',
    name: 'Button',
    type: 'button',
    tagName: 'button',
    defaultContent: 'Click Me',
    defaultWidth: 120,
    defaultHeight: 40,
    icon: '🔘',
    description: 'Add a clickable button',
  },
  {
    id: 'image',
    name: 'Image',
    type: 'image',
    tagName: 'img',
    defaultContent: '',
    defaultWidth: 200,
    defaultHeight: 150,
    icon: '🖼️',
    description: 'Add an image to your page',
    properties: {
      src: 'https://via.placeholder.com/200x150',
      alt: 'Placeholder image',
    },
  },
  {
    id: 'container',
    name: 'Container',
    type: 'container',
    tagName: 'div',
    defaultContent: 'Container',
    defaultWidth: 300,
    defaultHeight: 200,
    icon: '📦',
    description: 'Add a container to group elements',
  },
  {
    id: 'link',
    name: 'Link',
    type: 'link',
    tagName: 'a',
    defaultContent: 'Click here',
    defaultWidth: 100,
    defaultHeight: 30,
    icon: '🔗',
    description: 'Add a hyperlink',
    properties: {
      href: '#',
    },
  },
];

export const ComponentLibrary: React.FC = () => {
  const { handleDragStart } = useDragAndDrop();

  const handleComponentDragStart = (component: ComponentTemplate) => (e: React.DragEvent) => {
    handleDragStart(e, {
      type: 'component',
      componentType: component.type,
      defaultContent: component.defaultContent,
      defaultWidth: component.defaultWidth,
      defaultHeight: component.defaultHeight,
      properties: component.properties || {},
    });
  };

  return (
    <div className="component-library">
      <h3 style={{ marginBottom: '1rem', color: '#333' }}>Component Library</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
        {componentTemplates.map((component) => (
          <div
            key={component.id}
            draggable
            onDragStart={handleComponentDragStart(component)}
            style={{
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#fff',
              cursor: 'grab',
              transition: 'all 0.2s ease',
              textAlign: 'center',
            }}
            className="component-item"
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f8f9fa';
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#fff';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              {component.icon}
            </div>
            <div style={{ fontWeight: '600', fontSize: '0.875rem', color: '#333' }}>
              {component.name}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.25rem' }}>
              {component.description}
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#495057' }}>How to use:</h4>
        <p style={{ margin: 0, fontSize: '0.875rem', color: '#6c757d' }}>
          Drag and drop components from this library onto the canvas to add them to your page.
        </p>
      </div>
    </div>
  );
};
