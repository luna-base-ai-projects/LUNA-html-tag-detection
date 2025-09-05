

/**
 * PropertyPanel - Panel for editing component properties
 */

import React from 'react';
import { useComponents } from '../hooks/useComponents';

export const PropertyPanel: React.FC = () => {
  const { components, getters } = useComponents();
  
  const selectedComponents = getters.getSelectedComponents();
  const selectedComponent = selectedComponents.length > 0 ? selectedComponents[0] : null;

  if (!selectedComponent) {
    return (
      <div className="property-panel">
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Properties</h3>
        <div style={{ 
          textAlign: 'center', 
          color: '#6c757d', 
          padding: '2rem 1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px',
          border: '1px solid #dee2e6'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📝</div>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>
            Select a component on the canvas to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const handlePropertyChange = (property: string, value: string) => {
    // This would typically dispatch an action to update the component
    console.log(`Updating ${property} to ${value}`, selectedComponent.id);
  };

  const handleStyleChange = (property: string, value: string) => {
    // This would typically dispatch an action to update the component styles
    console.log(`Updating style ${property} to ${value}`, selectedComponent.id);
  };

  return (
    <div className="property-panel">
      <h3 style={{ marginBottom: '1rem', color: '#333' }}>Properties</h3>
      
      {/* Component Info */}
      <div style={{ 
        marginBottom: '1rem', 
        padding: '0.75rem', 
        backgroundColor: '#e3f2fd', 
        borderRadius: '4px',
        border: '1px solid #bbdefb'
      }}>
        <div style={{ fontWeight: '600', color: '#1976d2', marginBottom: '0.25rem' }}>
          {selectedComponent.type} Component
        </div>
        <div style={{ fontSize: '0.75rem', color: '#666' }}>
          ID: {selectedComponent.id}
        </div>
      </div>

      {/* Content Properties */}
      <div style={{ marginBottom: '1rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#495057', fontSize: '0.875rem' }}>
          Content
        </h4>
        <textarea
          value={selectedComponent.content}
          onChange={(e) => handlePropertyChange('content', e.target.value)}
          style={{
            width: '100%',
            padding: '0.5rem',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '0.875rem',
            resize: 'vertical',
            minHeight: '60px',
          }}
          placeholder="Enter content..."
        />
      </div>

      {/* Style Properties */}
      <div style={{ marginBottom: '1rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#495057', fontSize: '0.875rem' }}>
          Styles
        </h4>
        
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
              Width
            </label>
            <input
              type="text"
              value={selectedComponent.styles.width || ''}
              onChange={(e) => handleStyleChange('width', e.target.value)}
              style={{
                width: '100%',
                padding: '0.375rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '0.875rem',
              }}
              placeholder="e.g., 200px, 100%"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
              Height
            </label>
            <input
              type="text"
              value={selectedComponent.styles.height || ''}
              onChange={(e) => handleStyleChange('height', e.target.value)}
              style={{
                width: '100%',
                padding: '0.375rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '0.875rem',
              }}
              placeholder="e.g., 100px, auto"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
              Background Color
            </label>
            <input
              type="color"
              value={selectedComponent.styles.backgroundColor || '#ffffff'}
              onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
              style={{
                width: '100%',
                padding: '0.25rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                height: '32px',
              }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
              Text Color
            </label>
            <input
              type="color"
              value={selectedComponent.styles.color || '#000000'}
              onChange={(e) => handleStyleChange('color', e.target.value)}
              style={{
                width: '100%',
                padding: '0.25rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                height: '32px',
              }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
              Font Size
            </label>
            <input
              type="text"
              value={selectedComponent.styles.fontSize || ''}
              onChange={(e) => handleStyleChange('fontSize', e.target.value)}
              style={{
                width: '100%',
                padding: '0.375rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '0.875rem',
              }}
              placeholder="e.g., 14px, 1rem"
            />
          </div>
        </div>
      </div>

      {/* Position Properties */}
      <div style={{ marginBottom: '1rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#495057', fontSize: '0.875rem' }}>
          Position
        </h4>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
              Left
            </label>
            <input
              type="text"
              value={selectedComponent.styles.left || ''}
              onChange={(e) => handleStyleChange('left', e.target.value)}
              style={{
                width: '100%',
                padding: '0.375rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '0.875rem',
              }}
              placeholder="e.g., 10px"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
              Top
            </label>
            <input
              type="text"
              value={selectedComponent.styles.top || ''}
              onChange={(e) => handleStyleChange('top', e.target.value)}
              style={{
                width: '100%',
                padding: '0.375rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '0.875rem',
              }}
              placeholder="e.g., 10px"
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          style={{
            flex: 1,
            padding: '0.5rem',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '0.875rem',
            cursor: 'pointer',
          }}
          onClick={() => {
            // This would typically dispatch an action to remove the component
            console.log('Remove component', selectedComponent.id);
          }}
        >
          Remove Component
        </button>
        
        <button
          style={{
            flex: 1,
            padding: '0.5rem',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '0.875rem',
            cursor: 'pointer',
          }}
          onClick={() => {
            // This would typically dispatch an action to duplicate the component
            console.log('Duplicate component', selectedComponent.id);
          }}
        >
          Duplicate
        </button>
      </div>
    </div>
  );
};
