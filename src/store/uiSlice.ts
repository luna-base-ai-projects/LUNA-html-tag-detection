
/**
 * UI Slice - Redux state management for UI operations
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  sidebarOpen: boolean;
  activePanel: string | null;
  viewportMode: string;
  isDragging: boolean;
  isResizing: boolean;
  showGrid: boolean;
  showRulers: boolean;
  zoomLevel: number;
  selectedTool: string;
  modalOpen: boolean;
  modalContent: string | null;
  notifications: Array<{
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    message: string;
    timestamp: Date;
  }>;
  loading: boolean;
  error: string | null;
}

const initialState: UIState = {
  sidebarOpen: true,
  activePanel: 'components',
  viewportMode: 'desktop',
  isDragging: false,
  isResizing: false,
  showGrid: true,
  showRulers: false,
  zoomLevel: 100,
  selectedTool: 'select',
  modalOpen: false,
  modalContent: null,
  notifications: [],
  loading: false,
  error: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setActivePanel: (state, action: PayloadAction<string | null>) => {
      state.activePanel = action.payload;
    },
    setViewportMode: (state, action: PayloadAction<string>) => {
      state.viewportMode = action.payload;
    },
    setDragging: (state, action: PayloadAction<boolean>) => {
      state.isDragging = action.payload;
    },
    setResizing: (state, action: PayloadAction<boolean>) => {
      state.isResizing = action.payload;
    },
    toggleGrid: (state) => {
      state.showGrid = !state.showGrid;
    },
    setShowGrid: (state, action: PayloadAction<boolean>) => {
      state.showGrid = action.payload;
    },
    toggleRulers: (state) => {
      state.showRulers = !state.showRulers;
    },
    setShowRulers: (state, action: PayloadAction<boolean>) => {
      state.showRulers = action.payload;
    },
    setZoomLevel: (state, action: PayloadAction<number>) => {
      state.zoomLevel = Math.max(25, Math.min(400, action.payload));
    },
    setSelectedTool: (state, action: PayloadAction<string>) => {
      state.selectedTool = action.payload;
    },
    openModal: (state, action: PayloadAction<string>) => {
      state.modalOpen = true;
      state.modalContent = action.payload;
    },
    closeModal: (state) => {
      state.modalOpen = false;
      state.modalContent = null;
    },
    addNotification: (state, action: PayloadAction<{
      id: string;
      type: 'info' | 'success' | 'warning' | 'error';
      message: string;
    }>) => {
      state.notifications.push({
        ...action.payload,
        timestamp: new Date(),
      });
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload
      );
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetUI: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setActivePanel,
  setViewportMode,
  setDragging,
  setResizing,
  toggleGrid,
  setShowGrid,
  toggleRulers,
  setShowRulers,
  setZoomLevel,
  setSelectedTool,
  openModal,
  closeModal,
  addNotification,
  removeNotification,
  clearNotifications,
  setLoading,
  setError,
  clearError,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
