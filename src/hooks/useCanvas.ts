
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { 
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
  resetCanvas 
} from '../store/slices/canvasSlice'
import type { CanvasState } from '../store/slices/canvasSlice'

export const useCanvas = () => {
  const dispatch = useAppDispatch()
  const canvas = useAppSelector((state) => state.canvas)

  const actions = {
    setZoom: (zoom: number) => dispatch(setZoom(zoom)),
    setPan: (pan: { x: number; y: number }) => dispatch(setPan(pan)),
    setGridSize: (gridSize: number) => dispatch(setGridSize(gridSize)),
    toggleGrid: () => dispatch(toggleGrid()),
    toggleSnapToGrid: () => dispatch(toggleSnapToGrid()),
    setViewportSize: (size: { width: number; height: number }) => dispatch(setViewportSize(size)),
    setDeviceMode: (mode: 'desktop' | 'tablet' | 'mobile') => dispatch(setDeviceMode(mode)),
    setSelectedComponentId: (id: string | null) => dispatch(setSelectedComponentId(id)),
    setIsDragging: (isDragging: boolean) => dispatch(setIsDragging(isDragging)),
    setIsResizing: (isResizing: boolean) => dispatch(setIsResizing(isResizing)),
    resetCanvas: () => dispatch(resetCanvas()),
  }

  return {
    canvas: canvas as CanvasState,
    actions,
  }
}
