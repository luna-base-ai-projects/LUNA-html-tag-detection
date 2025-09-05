
/**
 * Project Slice - Redux state management for project operations
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProjectState } from '../core/types';

const initialState: ProjectState = {
  id: '',
  name: 'Untitled Project',
  canvas: {
    zoom: 100,
    pan: { x: 0, y: 0 },
    gridSize: 10,
    snapToGrid: true,
    selectedComponentId: null,
    components: [],
  },
  lastSaved: new Date(),
  version: 1,
};

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    setProject: (state, action: PayloadAction<ProjectState>) => {
      Object.assign(state, action.payload);
    },
    setProjectName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    setProjectId: (state, action: PayloadAction<string>) => {
      state.id = action.payload;
    },
    updateLastSaved: (state) => {
      state.lastSaved = new Date();
    },
    incrementVersion: (state) => {
      state.version += 1;
    },
    setVersion: (state, action: PayloadAction<number>) => {
      state.version = action.payload;
    },
    updateCanvas: (state, action: PayloadAction<Partial<typeof initialState.canvas>>) => {
      state.canvas = { ...state.canvas, ...action.payload };
    },
    resetProject: (state) => {
      Object.assign(state, {
        ...initialState,
        id: state.id,
        name: state.name,
      });
    },
    createNewProject: (state, action: PayloadAction<{ id?: string; name?: string }>) => {
      const { id, name } = action.payload;
      Object.assign(state, {
        ...initialState,
        id: id || `project_${Date.now()}`,
        name: name || 'Untitled Project',
      });
    },
  },
});

export const {
  setProject,
  setProjectName,
  setProjectId,
  updateLastSaved,
  incrementVersion,
  setVersion,
  updateCanvas,
  resetProject,
  createNewProject,
} = projectSlice.actions;

export default projectSlice.reducer;
