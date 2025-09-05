
/**
 * Components Slice - Redux state management for component operations
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ComponentProps } from '../core/types';

interface ComponentsState {
  components: ComponentProps[];
  selectedComponent: ComponentProps | null;
  componentHistory: ComponentProps[][];
  historyIndex: number;
}

const initialState: ComponentsState = {
  components: [],
  selectedComponent: null,
  componentHistory: [],
  historyIndex: -1,
};

const componentsSlice = createSlice({
  name: 'components',
  initialState,
  reducers: {
    addComponent: (state, action: PayloadAction<ComponentProps>) => {
      state.components.push(action.payload);
      this.saveToHistory(state);
    },
    removeComponent: (state, action: PayloadAction<string>) => {
      state.components = state.components.filter(
        (component) => component.id !== action.payload
      );
      if (state.selectedComponent?.id === action.payload) {
        state.selectedComponent = null;
      }
      this.saveToHistory(state);
    },
    updateComponent: (state, action: PayloadAction<{ id: string; updates: Partial<ComponentProps> }>) => {
      const { id, updates } = action.payload;
      const componentIndex = state.components.findIndex((c) => c.id === id);
      if (componentIndex !== -1) {
        state.components[componentIndex] = {
          ...state.components[componentIndex],
          ...updates,
        };
        if (state.selectedComponent?.id === id) {
          state.selectedComponent = state.components[componentIndex];
        }
      }
      this.saveToHistory(state);
    },
    setSelectedComponent: (state, action: PayloadAction<ComponentProps | null>) => {
      state.selectedComponent = action.payload;
    },
    clearComponents: (state) => {
      state.components = [];
      state.selectedComponent = null;
      this.saveToHistory(state);
    },
    duplicateComponent: (state, action: PayloadAction<string>) => {
      const component = state.components.find((c) => c.id === action.payload);
      if (component) {
        const duplicated = {
          ...component,
          id: `${component.id}_copy_${Date.now()}`,
        };
        state.components.push(duplicated);
        this.saveToHistory(state);
      }
    },
    moveComponent: (state, action: PayloadAction<{ id: string; newIndex: number }>) => {
      const { id, newIndex } = action.payload;
      const componentIndex = state.components.findIndex((c) => c.id === id);
      if (componentIndex !== -1) {
        const [movedComponent] = state.components.splice(componentIndex, 1);
        state.components.splice(newIndex, 0, movedComponent);
        this.saveToHistory(state);
      }
    },
    undo: (state) => {
      if (state.historyIndex > 0) {
        state.historyIndex -= 1;
        state.components = JSON.parse(JSON.stringify(state.componentHistory[state.historyIndex]));
      }
    },
    redo: (state) => {
      if (state.historyIndex < state.componentHistory.length - 1) {
        state.historyIndex += 1;
        state.components = JSON.parse(JSON.stringify(state.componentHistory[state.historyIndex]));
      }
    },
    saveToHistory: (state) => {
      // Remove any history after current index
      state.componentHistory = state.componentHistory.slice(0, state.historyIndex + 1);
      
      // Add current state to history
      state.componentHistory.push(JSON.parse(JSON.stringify(state.components)));
      state.historyIndex = state.componentHistory.length - 1;
      
      // Limit history size to 50 items
      if (state.componentHistory.length > 50) {
        state.componentHistory.shift();
        state.historyIndex -= 1;
      }
    },
    clearHistory: (state) => {
      state.componentHistory = [];
      state.historyIndex = -1;
    },
  },
});

export const {
  addComponent,
  removeComponent,
  updateComponent,
  setSelectedComponent,
  clearComponents,
  duplicateComponent,
  moveComponent,
  undo,
  redo,
  saveToHistory,
  clearHistory,
} = componentsSlice.actions;

export default componentsSlice.reducer;
