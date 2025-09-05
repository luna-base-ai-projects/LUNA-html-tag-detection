
/**
 * Canvas Slice - Redux state management for canvas operations
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CanvasState, Point } from '../core/types';

const initialState: CanvasState = {
  zoom: 100,
  pan: { x: 0, y: 0 },
  gridSize: 10,
  snapToGrid: true,
  selectedComponentId: null,
  components: [],
};

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(25, Math.min(400, action.payload));
    },
    zoomIn: (state) => {
      state.zoom = Math.max(25, Math.min(400, state.zoom + 10));
    },
    zoomOut: (state) => {
      state.zoom = Math.max(25, Math.min(400, state.zoom - 10));
    },
    setPan: (state, action: PayloadAction<Point>) => {
      state.pan = action.payload;
    },
    panBy: (state, action: PayloadAction<Point>) => {
      state.pan.x += action.payload.x;
      state.pan.y += action.payload.y;
    },
    setGridSize: (state, action: PayloadAction<number>) => {
      state.gridSize = action.payload;
    },
    toggleSnapToGrid: (state) => {
      state.snapToGrid = !state.snapToGrid;
    },
    setSnapToGrid: (state, action: PayloadAction<boolean>) => {
      state.snapToGrid = action.payload;
    },
    setSelectedComponent: (state, action: PayloadAction<string | null>) => {
      state.selectedComponentId = action.payload;
    },
    clearSelection: (state) => {
      state.selectedComponentId = null;
    },
    addComponent: (state, action: PayloadAction<any>) => {
      state.components.push(action.payload);
    },
    removeComponent: (state, action: PayloadAction<string>) => {
      state.components = state.components.filter(
        (component) => component.id !== action.payload
      );
      if (state.selectedComponentId === action.payload) {
        state.selectedComponentId = null;
      }
    },
    updateComponent: (state, action: PayloadAction<{ id: string; updates: any }>) => {
      const { id, updates } = action.payload;
      const componentIndex = state.components.findIndex((c) => c.id === id);
      if (componentIndex !== -1) {
        state.components[componentIndex] = {
          ...state.components[componentIndex],
          ...updates,
        };
      }
    },
    reorderComponents: (state, action: PayloadAction<{ sourceIndex: number; destinationIndex: number }>) => {
      const { sourceIndex, destinationIndex } = action.payload;
      const [removed] = state.components.splice(sourceIndex, 1);
      state.components.splice(destinationIndex, 0, removed);
    },
    resetCanvas: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setZoom,
  zoomIn,
  zoomOut,
  setPan,
  panBy,
  setGridSize,
  toggleSnapToGrid,
  setSnapToGrid,
  setSelectedComponent,
  clearSelection,
  addComponent,
  removeComponent,
  updateComponent,
  reorderComponents,
  resetCanvas,
} = canvasSlice.actions;

export default canvasSlice.reducer;
