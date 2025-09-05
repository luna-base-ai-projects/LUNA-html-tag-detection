

import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CanvasState {
  zoom: number
  showGrid: boolean
  snapToGrid: boolean
  gridSize: number
  deviceMode: 'desktop' | 'tablet' | 'mobile'
  selectedComponentId: string | null
  panPosition: { x: number; y: number }
  viewportSize: { width: number; height: number }
  isDragging: boolean
  isResizing: boolean
}

const initialState: CanvasState = {
  zoom: 100,
  showGrid: true,
  snapToGrid: true,
  gridSize: 10,
  deviceMode: 'desktop',
  selectedComponentId: null,
  panPosition: { x: 0, y: 0 },
  viewportSize: { width: 1920, height: 1080 },
  isDragging: false,
  isResizing: false,
}

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(25, Math.min(400, action.payload))
    },
    setPan: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.panPosition = action.payload
    },
    setGridSize: (state, action: PayloadAction<number>) => {
      state.gridSize = Math.max(1, Math.min(50, action.payload))
    },
    toggleGrid: (state) => {
      state.showGrid = !state.showGrid
    },
    toggleSnapToGrid: (state) => {
      state.snapToGrid = !state.snapToGrid
    },
    setViewportSize: (state, action: PayloadAction<{ width: number; height: number }>) => {
      state.viewportSize = action.payload
    },
    setDeviceMode: (state, action: PayloadAction<'desktop' | 'tablet' | 'mobile'>) => {
      state.deviceMode = action.payload
    },
    setSelectedComponentId: (state, action: PayloadAction<string | null>) => {
      state.selectedComponentId = action.payload
    },
    setIsDragging: (state, action: PayloadAction<boolean>) => {
      state.isDragging = action.payload
    },
    setIsResizing: (state, action: PayloadAction<boolean>) => {
      state.isResizing = action.payload
    },
    resetCanvas: (state) => {
      Object.assign(state, initialState)
    },
    setPanPosition: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.panPosition = action.payload
    },
  },
})

export const { 
  setZoom, 
  setPan, 
  setGridSize, 
  toggleGrid, 
  toggleSnapToGrid, 
  setViewportSize, 
  setDeviceMode, 
  setSelectedComponentId, 
  setIsDragging, 
  setIsResizing, 
  resetCanvas,
  setPanPosition 
} = canvasSlice.actions

export default canvasSlice.reducer
export type { CanvasState }
