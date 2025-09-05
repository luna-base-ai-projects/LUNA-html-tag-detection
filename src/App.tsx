
import React, { useState, useCallback, useEffect, useRef } from 'react'
import styled, { keyframes } from 'styled-components'
import { AppHeader } from './components/AppHeader'
import { EditorCanvas } from './components/EditorCanvas'
import { EditorToolbar } from './components/EditorToolbar'
import { EditorStatusBar } from './components/EditorStatusBar'

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  overflow: hidden;
`

const EditorArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

interface ElementInfo {
  tagName: string
  id?: string
  classes?: string
  textContent?: string
  computedStyles?: Record<string, string>
}

function App() {
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null)
  const [editingElement, setEditingElement] = useState<HTMLElement | null>(null)
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null)
  const [elementInfo, setElementInfo] = useState<ElementInfo | null>(null)
  const [elementStyles, setElementStyles] = useState<Record<string, string>>({})
  const [highlightPosition, setHighlightPosition] = useState({ top: 0, left: 0, width: 0, height: 0 })
  const [debugInfo, setDebugInfo] = useState<string>('')

  const canvasRef = useRef<HTMLDivElement>(null)

  const getElementInfo = useCallback((element: HTMLElement): ElementInfo => {
    const computedStyle = window.getComputedStyle(element)
    const styles: Record<string, string> = {}
    
    // Extract relevant computed styles
    const relevantProperties = ['color', 'backgroundColor', 'fontSize', 'fontWeight', 'padding', 'margin', 'border', 'borderRadius']
    relevantProperties.forEach(prop => {
      const value = computedStyle.getPropertyValue(prop)
      if (value && value !== 'none' && value !== 'auto') {
        styles[prop] = value
      }
    })
    
    return {
      tagName: element.tagName.toLowerCase(), 
      id: element.id || undefined, 
      classes: element.className || undefined, 
      textContent: element.textContent?.trim() || undefined, 
      computedStyles: styles
    }
  }, [])

  const updateHighlightPosition = useCallback((element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    const canvasRect = canvasRef.current?.getBoundingClientRect() || { left: 0, top: 0 }
    const scrollTop = canvasRef.current?.scrollTop || 0
    const scrollLeft = canvasRef.current?.scrollLeft || 0
    
    setHighlightPosition({
      top: rect.top - canvasRect.top + scrollTop, 
      left: rect.left - canvasRect.left + scrollLeft, 
      width: rect.width, 
      height: rect.height
    })
  }, [])

  const isHtmlElement = useCallback((element: HTMLElement): boolean => {
    // Check if it's a valid HTML element (not text node, comment, etc.)
    return element && element.nodeType === Node.ELEMENT_NODE && element.tagName
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setDebugInfo(`Mouse move detected at: ${e.clientX}, ${e.clientY}`)
    
    if (editingElement) {
      setDebugInfo(prev => prev + ' (editing element, ignoring mouse move)')
      return
    }

    const target = e.target as HTMLElement
    setDebugInfo(prev => prev + ` | Target: ${target.tagName}.${target.className}`)
    
    // Check if we're on the canvas background
    if (target === canvasRef.current) {
      setHoveredElement(null)
      setElementInfo(null)
      setDebugInfo(prev => prev + ' | Canvas background detected')
      return
    }

    // Detect ANY HTML element
    if (isHtmlElement(target)) {
      setHoveredElement(target)
      const info = getElementInfo(target)
      setElementInfo(info)
      setElementStyles(info.computedStyles || {})
      updateHighlightPosition(target)
      setDebugInfo(prev => prev + ` | Element detected: ${target.tagName}`)
    } else {
      // If not an HTML element, try to find the closest HTML element parent
      const parentElement = target.parentElement
      if (parentElement && isHtmlElement(parentElement)) {
        setHoveredElement(parentElement)
        const info = getElementInfo(parentElement)
        setElementInfo(info)
        setElementStyles(info.computedStyles || {})
        updateHighlightPosition(parentElement)
        setDebugInfo(prev => prev + ` | Parent element detected: ${parentElement.tagName}`)
      } else {
        setHoveredElement(null)
        setElementInfo(null)
        setDebugInfo(prev => prev + ' | No HTML element found')
      }
    }
  }, [editingElement, isHtmlElement, getElementInfo, updateHighlightPosition])

  const handleClick = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement
    setDebugInfo(`Click detected on: ${target.tagName}`)
    
    // If clicking on the canvas background, clear selection and auto-save
    if (target === canvasRef.current) {
      if (editingElement) {
        // Auto-save the current editing element
        editingElement.removeAttribute('contenteditable')
        setEditingElement(null)
        console.log('Auto-saved element content (clicked outside)')
        setDebugInfo(prev => prev + ' | Auto-saved editing element')
      }
      setSelectedElement(null)
      setElementInfo(null)
      setDebugInfo(prev => prev + ' | Canvas background clicked, selection cleared')
      return
    }

    // Handle ANY HTML element click
    if (isHtmlElement(target)) {
      // Auto-save the previous element if there was one
      if (editingElement && editingElement !== target) {
        editingElement.removeAttribute('contenteditable')
        setEditingElement(null)
        console.log('Auto-saved previous element content (switching elements)')
        setDebugInfo(prev => prev + ' | Auto-saved previous element')
      }
      
      setSelectedElement(target)
      const info = getElementInfo(target)
      setElementInfo(info)
      setElementStyles(info.computedStyles || {})
      updateHighlightPosition(target)
      setDebugInfo(prev => prev + ` | Element selected: ${target.tagName}`)
      
      // Enable inline editing for text-content elements
      const textEditableTags = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'SPAN', 'DIV', 'LABEL', 'BUTTON', 'A', 'LI', 'TD', 'TH']
      if (textEditableTags.includes(target.tagName)) {
        setEditingElement(target)
        target.setAttribute('contenteditable', 'true')
        target.focus()
        
        // Select all text for easy editing
        const range = document.createRange()
        range.selectNodeContents(target)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
        setDebugInfo(prev => prev + ' | Element set to editable')
      }
    } else {
      // If clicking on a non-HTML element, try to find the closest HTML element parent
      const parentElement = target.parentElement
      if (parentElement && isHtmlElement(parentElement)) {
        // Auto-save the previous element if there was one
        if (editingElement && editingElement !== parentElement) {
          editingElement.removeAttribute('contenteditable')
          setEditingElement(null)
          console.log('Auto-saved previous element content (switching elements)')
          setDebugInfo(prev => prev + ' | Auto-saved previous element (parent)')
        }
        
        setSelectedElement(parentElement)
        const info = getElementInfo(parentElement)
        setElementInfo(info)
        setElementStyles(info.computedStyles || {})
        updateHighlightPosition(parentElement)
        setDebugInfo(prev => prev + ` | Parent element selected: ${parentElement.tagName}`)
        
        // Enable inline editing for text-content elements
        const textEditableTags = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'SPAN', 'DIV', 'LABEL', 'BUTTON', 'A', 'LI', 'TD', 'TH']
        if (textEditableTags.includes(parentElement.tagName)) {
          setEditingElement(parentElement)
          parentElement.setAttribute('contenteditable', 'true')
          parentElement.focus()
          
          // Select all text for easy editing
          const range = document.createRange()
          range.selectNodeContents(parentElement)
          const selection = window.getSelection()
          selection?.removeAllRanges()
          selection?.addRange(range)
          setDebugInfo(prev => prev + ' | Parent element set to editable')
        }
      }
    }
  }, [editingElement, isHtmlElement, getElementInfo, updateHighlightPosition])

  const handleClearSelection = useCallback(() => {
    if (editingElement) {
      editingElement.removeAttribute('contenteditable')
      console.log('Auto-saved element content (clear selection)')
      setDebugInfo('Cleared selection and auto-saved')
    }
    setSelectedElement(null)
    setEditingElement(null)
    setElementInfo(null)
  }, [editingElement])

  const handleSaveEdit = useCallback(() => {
    if (editingElement) {
      editingElement.removeAttribute('contenteditable')
      setEditingElement(null)
      // Update element info with new content
      setElementInfo(getElementInfo(editingElement))
      console.log('Manually saved element content')
      setDebugInfo('Manually saved element content')
    }
  }, [editingElement, getElementInfo])

  const handleSaveProject = useCallback(() => {
    // Auto-save any current editing first
    if (editingElement) {
      editingElement.removeAttribute('contenteditable')
      setEditingElement(null)
      console.log('Auto-saved element content before project save')
    }
    console.log('Saving project...')
    setDebugInfo('Saving project...')
    // Implement save functionality
  }, [editingElement])

  const handleExport = useCallback(() => {
    // Auto-save any current editing first
    if (editingElement) {
      editingElement.removeAttribute('contenteditable')
      setEditingElement(null)
      console.log('Auto-saved element content before export')
    }
    console.log('Exporting project...')
    setDebugInfo('Exporting project...')
    // Implement export functionality
  }, [editingElement])

  const handlePreview = useCallback(() => {
    // Auto-save any current editing first
    if (editingElement) {
      editingElement.removeAttribute('contenteditable')
      setEditingElement(null)
      console.log('Auto-saved element content before preview')
    }
    console.log('Preview mode...')
    setDebugInfo('Preview mode...')
    // Implement preview functionality
  }, [editingElement])

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (editingElement) {
        // Ctrl+Enter or Cmd+Enter to save edit
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault()
          handleSaveEdit()
        }
        // Escape to cancel edit
        if (e.key === 'Escape') {
          e.preventDefault()
          handleClearSelection()
        }
      }
      
      // Ctrl+S or Cmd+S to save project
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        handleSaveProject()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [editingElement, handleSaveEdit, handleClearSelection, handleSaveProject])

  // Enhanced click outside detection with auto-save
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      // Check if we have a selected element and the click is outside both the element and the canvas
      if (selectedElement && !selectedElement.contains(e.target as Node)) {
        // If clicking outside the entire canvas area, auto-save and clear selection
        if (!canvasRef.current?.contains(e.target as Node)) {
          if (editingElement) {
            editingElement.removeAttribute('contenteditable')
            setEditingElement(null)
            console.log('Auto-saved element content (clicked outside canvas)')
          }
          setSelectedElement(null)
          setElementInfo(null)
          setElementStyles({})
        }
        // If clicking on canvas background but not on the selected element
        else if (e.target === canvasRef.current || (e.target as HTMLElement) === canvasRef.current) {
          if (editingElement) {
            editingElement.removeAttribute('contenteditable')
            setEditingElement(null)
            console.log('Auto-saved element content (clicked on canvas background)')
          }
          setSelectedElement(null)
          setElementInfo(null)
          setElementStyles({})
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [selectedElement, editingElement])

  return (
    <AppContainer>
      <AppHeader onSaveProject={handleSaveProject} onExport={handleExport} />
      
      <EditorArea>
        <EditorToolbar onPreview={handlePreview} />
        
        <EditorCanvas
          ref={canvasRef}
          hoveredElement={hoveredElement}
          editingElement={editingElement}
          elementInfo={elementInfo}
          onMouseMove={handleMouseMove}
          onClick={handleClick}
        />
        
        <EditorStatusBar
          hoveredElement={hoveredElement}
          editingElement={editingElement}
          elementInfo={elementInfo}
          highlightPosition={highlightPosition}
          debugInfo={debugInfo}
        />
      </EditorArea>
    </AppContainer>
  )
}

export default App
