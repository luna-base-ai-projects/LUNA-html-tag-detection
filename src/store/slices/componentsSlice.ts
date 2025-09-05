

import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Component {
  id: string
  type: string
  tagName: string
  content: string
  styles: Record<string, any>
  attributes: Record<string, any>
  children: string[]
  parentId: string | null
  position: { x: number; y: number }
  size: { width: number; height: number }
  isVisible: boolean
  isLocked: boolean
}

interface ComponentsState {
  components: Record<string, Component>
  selectedComponentIds: string[]
  clipboard: Component | null
  draggedComponent: Component | null
  history: Component[][]
  currentHistoryIndex: number
}

const initialState: ComponentsState = {
  components: {},
  selectedComponentIds: [],
  clipboard: null,
  draggedComponent: null,
  history: [],
  currentHistoryIndex: -1,
}

const componentsSlice = createSlice({
  name: 'components',
  initialState,
  reducers: {
    addComponent: (state, action: PayloadAction<Component>) => {
      const component = action.payload
      state.components[component.id] = component
    },
    updateComponent: (state, action: PayloadAction<{ id: string; updates: Partial<Component> }>) => {
      const { id, updates } = action.payload
      if (state.components[id]) {
        state.components[id] = { ...state.components[id], ...updates }
      }
    },
    removeComponent: (state, action: PayloadAction<string>) => {
      delete state.components[action.payload]
      state.selectedComponentIds = state.selectedComponentIds.filter(id => id !== action.payload)
    },
    setSelectedComponentIds: (state, action: PayloadAction<string[]>) => {
      state.selectedComponentIds = action.payload
    },
    setClipboard: (state, action: PayloadAction<Component | null>) => {
      state.clipboard = action.payload
    },
    setDraggedComponent: (state, action: PayloadAction<Component | null>) => {
      state.draggedComponent = action.payload
    },
    clearComponents: (state) => {
      state.components = {}
      state.selectedComponentIds = []
    },
    // Additional actions for GrapesJS interface
    setSelectedComponent: (state, action: PayloadAction<string | null>) => {
      if (action.payload === null) {
        state.selectedComponentIds = []
      } else {
        state.selectedComponentIds = [action.payload]
      }
    },
    clearSelection: (state) => {
      state.selectedComponentIds = []
    },
    saveToHistory: (state) => {
      const currentState = Object.values(state.components)
      // Remove any future history if we're not at the end
      if (state.currentHistoryIndex < state.history.length - 1) {
        state.history = state.history.slice(0, state.currentHistoryIndex + 1)
      }
      state.history.push(currentState)
      state.currentHistoryIndex = state.history.length - 1
    },
    undo: (state) => {
      if (state.currentHistoryIndex > 0) {
        state.currentHistoryIndex--
        const previousState = state.history[state.currentHistoryIndex]
        state.components = previousState.reduce((acc, component) => {
          acc[component.id] = component
          return acc
        }, {} as Record<string, Component>)
      }
    },
    redo: (state) => {
      if (state.currentHistoryIndex < state.history.length - 1) {
        state.currentHistoryIndex++
        const nextState = state.history[state.currentHistoryIndex]
        state.components = nextState.reduce((acc, component) => {
          acc[component.id] = component
          return acc
        }, {} as Record<string, Component>)
      }
    },
  },
})

export const {
  addComponent,
  updateComponent,
  removeComponent,
  setSelectedComponentIds,
  setClipboard,
  setDraggedComponent,
  clearComponents,
  setSelectedComponent,
  clearSelection,
  saveToHistory,
  undo,
  redo,
} = componentsSlice.actions

export default componentsSlice.reducer
export type { Component, ComponentsState }
