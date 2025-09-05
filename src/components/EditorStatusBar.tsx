
import React from 'react'
import styled from 'styled-components'

const StatusBarContainer = styled.div`
  background: #2c3e50;
  color: white;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  border-top: 1px solid #34495e;
`

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const StatusIndicator = styled.div<{ active: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.active ? '#27ae60' : '#95a5a6'};
`

const DebugInfo = styled.div`
  margin-left: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.75rem;
  color: #ecf0f1;
  max-width: 400px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export interface EditorStatusBarProps {
  hoveredElement: HTMLElement | null
  editingElement: HTMLElement | null
  elementInfo: any
  highlightPosition: { top: number; left: number; width: number; height: number }
  debugInfo?: string
}

export const EditorStatusBar: React.FC<EditorStatusBarProps> = ({
  hoveredElement,
  editingElement,
  elementInfo,
  highlightPosition,
  debugInfo = ''
}) => {
  return (
    <StatusBarContainer>
      <StatusItem>
        <StatusIndicator active={!!hoveredElement} />
        <span>Hover: {hoveredElement ? hoveredElement.tagName : 'None'}</span>
      </StatusItem>
      
      <StatusItem>
        <StatusIndicator active={!!editingElement} />
        <span>Editing: {editingElement ? editingElement.tagName : 'None'}</span>
      </StatusItem>
      
      <StatusItem>
        <span>Selected: {elementInfo ? `${elementInfo.tagName}${elementInfo.id ? `#${elementInfo.id}` : ''}` : 'None'}</span>
      </StatusItem>
      
      <StatusItem>
        <span>Position: {Math.round(highlightPosition.left)}, {Math.round(highlightPosition.top)}</span>
      </StatusItem>
      
      <StatusItem>
        <span>Size: {Math.round(highlightPosition.width)}×{Math.round(highlightPosition.height)}</span>
      </StatusItem>
      
      {debugInfo && (
        <DebugInfo title={debugInfo}>
          {debugInfo}
        </DebugInfo>
      )}
    </StatusBarContainer>
  )
}
