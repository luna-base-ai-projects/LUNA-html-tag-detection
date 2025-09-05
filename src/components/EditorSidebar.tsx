
import React from 'react'
import styled from 'styled-components'

const Sidebar = styled.aside`
  width: 320px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

const SidebarHeader = styled.div`
  padding: 1rem 1.5rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(248, 250, 252, 0.8);
`

const SidebarTitle = styled.h3`
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`

const SidebarContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
`

const PropertyPanel = styled.div`
  background: rgba(248, 250, 252, 0.8);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
`

const PropertyTitle = styled.h4`
  margin: 0 0 0.75rem 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const PropertyGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
`

const PropertyItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`

const PropertyLabel = styled.label`
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
`

const PropertyInput = styled.input`
  padding: 0.375rem 0.5rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 0.875rem;
  background: white;
  outline: none;
  
  &:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`

const InstructionsPanel = styled.div`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid rgba(102, 126, 234, 0.2);
`

const InstructionsList = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: #4b5563;
  
  li {
    margin-bottom: 0.375rem;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`

const Button = styled.button<{ variant?: 'primary' | 'secondary' | 'ghost'; size?: 'sm' | 'md' | 'lg' }>`
  padding: ${props => {
    switch (props.size) {
      case 'sm': return '0.375rem 0.75rem'
      case 'lg': return '0.75rem 1.5rem'
      default: return '0.5rem 1rem'
    }
  }};
  border: 1px solid ${props => {
    switch (props.variant) {
      case 'ghost': return 'transparent'
      case 'secondary': return 'rgba(0, 0, 0, 0.1)'
      default: return 'transparent'
    }
  }};
  border-radius: 8px;
  background: ${props => {
    switch (props.variant) {
      case 'ghost': return 'transparent'
      case 'secondary': return 'rgba(255, 255, 255, 0.8)'
      default: return 'linear-gradient(45deg, #667eea, #764ba2)'
    }
  }};
  color: ${props => {
    switch (props.variant) {
      case 'ghost': return '#6b7280'
      case 'secondary': return '#374151'
      default: return 'white'
    }
  }};
  cursor: pointer;
  font-size: ${props => {
    switch (props.size) {
      case 'sm': return '0.75rem'
      case 'lg': return '1rem'
      default: return '0.875rem'
    }
  }};
  font-weight: ${props => props.variant === 'ghost' ? '400' : '500'};
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: ${props => {
      switch (props.variant) {
        case 'ghost': return 'none'
        default: return '0 4px 12px rgba(0, 0, 0, 0.15)'
      }
    }};
    background: ${props => {
      switch (props.variant) {
        case 'ghost': return 'rgba(0, 0, 0, 0.05)'
        case 'secondary': return 'rgba(255, 255, 255, 0.95)'
        default: return 'linear-gradient(45deg, #5a67d8, #6b46c1)'
      }
    }};
  }
  
  &:active {
    transform: translateY(0);
  }
`

interface ElementInfo {
  tagName: string
  id?: string
  classes?: string
  textContent?: string
  computedStyles?: Record<string, string>
}

interface EditorSidebarProps {
  elementInfo: ElementInfo | null
  elementStyles: Record<string, string>
  selectedElement: HTMLElement | null
  onClearSelection: () => void
  onSaveEdit: () => void
}

export const EditorSidebar: React.FC<EditorSidebarProps> = ({
  elementInfo,
  elementStyles,
  selectedElement,
  onClearSelection,
  onSaveEdit
}) => {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarTitle>Editor Tools</SidebarTitle>
      </SidebarHeader>
      
      <SidebarContent>
        <InstructionsPanel>
          <PropertyTitle>
            <span>📖</span>
            Quick Start Guide
          </PropertyTitle>
          <InstructionsList>
            <li>Hover over elements to highlight them</li>
            <li>Click text elements to edit inline</li>
            <li>Use Ctrl+Enter to save edits</li>
            <li>Press Escape to cancel editing</li>
            <li>View element properties in real-time</li>
          </InstructionsList>
        </InstructionsPanel>

        {elementInfo && (
          <PropertyPanel>
            <PropertyTitle>
              <span>🎯</span>
              Element Information
            </PropertyTitle>
            <PropertyGrid>
              <PropertyItem>
                <PropertyLabel>Tag Name</PropertyLabel>
                <PropertyInput value={elementInfo.tagName.toUpperCase()} readOnly />
              </PropertyItem>
              {elementInfo.id && (
                <PropertyItem>
                  <PropertyLabel>ID</PropertyLabel>
                  <PropertyInput value={elementInfo.id} readOnly />
                </PropertyItem>
              )}
              <PropertyItem>
                <PropertyLabel>Text Length</PropertyLabel>
                <PropertyInput value={elementInfo.textContent?.length || 0} readOnly />
              </PropertyItem>
              <PropertyItem>
                <PropertyLabel>Has Classes</PropertyLabel>
                <PropertyInput value={elementInfo.classes ? 'Yes' : 'No'} readOnly />
              </PropertyItem>
            </PropertyGrid>
          </PropertyPanel>
        )}

        {Object.keys(elementStyles).length > 0 && (
          <PropertyPanel>
            <PropertyTitle>
              <span>🎨</span>
              Computed Styles
            </PropertyTitle>
            <PropertyGrid>
              {Object.entries(elementStyles).slice(0, 4).map(([property, value]) => (
                <PropertyItem key={property}>
                  <PropertyLabel>{property}</PropertyLabel>
                  <PropertyInput value={value} readOnly />
                </PropertyItem>
              ))}
            </PropertyGrid>
          </PropertyPanel>
        )}

        {selectedElement && (
          <PropertyPanel>
            <PropertyTitle>
              <span>✏️</span>
              Editing Controls
            </PropertyTitle>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button variant="secondary" size="sm" onClick={onClearSelection}>
                Clear Selection
              </Button>
              <Button variant="primary" size="sm" onClick={onSaveEdit}>
                Save Changes
              </Button>
            </div>
          </PropertyPanel>
        )}
      </SidebarContent>
    </Sidebar>
  )
}
