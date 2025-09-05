
import React from 'react'
import styled from 'styled-components'

const Toolbar = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  min-height: 48px;
`

const ToolGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0 0.5rem;
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  
  &:last-child {
    border-right: none;
    margin-left: auto;
  }
`

const ToolButton = styled.button<{ active?: boolean; variant?: 'default' | 'primary' | 'secondary' }>`
  width: 36px;
  height: 36px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: ${props => props.active ? 'linear-gradient(45deg, #667eea, #764ba2)' : 'rgba(255, 255, 255, 0.8)'};
  color: ${props => props.active ? 'white' : '#374151'};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 14px;
  position: relative;
  
  &:hover {
    background: ${props => props.active ? 'linear-gradient(45deg, #5a67d8, #6b46c1)' : 'rgba(255, 255, 255, 0.95)'};
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  ${props => props.variant === 'primary' && `
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    width: auto;
    padding: 0 0.75rem;
    font-size: 0.875rem;
    font-weight: 500;
  `}
`

interface EditorToolbarProps {
  onPreview: () => void
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({ onPreview }) => {
  return (
    <Toolbar>
      <ToolGroup>
        <ToolButton active title="Select Tool (V)">
          ↖
        </ToolButton>
        <ToolButton title="Move Tool (M)">
          ✋
        </ToolButton>
        <ToolButton title="Text Tool (T)">
          📝
        </ToolButton>
      </ToolGroup>
      
      <ToolGroup>
        <ToolButton title="Undo (Ctrl+Z)">
          ↶
        </ToolButton>
        <ToolButton title="Redo (Ctrl+Y)">
          ↷
        </ToolButton>
      </ToolGroup>
      
      <ToolGroup>
        <ToolButton title="Zoom Out">
          ➖
        </ToolButton>
        <ToolButton title="100%">
          100%
        </ToolButton>
        <ToolButton title="Zoom In">
          ➕
        </ToolButton>
        <ToolButton title="Reset Zoom">
          ⌂
        </ToolButton>
      </ToolGroup>
      
      <ToolGroup>
        <ToolButton title="Toggle Grid">
          ⊞
        </ToolButton>
      </ToolGroup>
      
      <ToolGroup>
        <ToolButton variant="primary" onClick={onPreview}>
          🚀 Preview
        </ToolButton>
      </ToolGroup>
    </Toolbar>
  )
}
