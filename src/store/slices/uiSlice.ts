

import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration: number
}

interface Panel {
  isVisible: boolean
  width: number
  position: 'left' | 'right'
}

interface UIState {
  theme: 'light' | 'dark'
  language: string
  notifications: Notification[]
  panels: {
    leftPanel: Panel
    rightPanel: Panel
    topPanel: Panel
    bottomPanel: Panel
  }
  modals: Record<string, boolean>
  loading: boolean
  error: string | null
  shortcuts: Record<string, boolean>
  sidebarOpen: boolean
  activePanel: 'components' | 'properties'
  selectedTool: 'select' | 'move' | 'text'
  showGrid: boolean
  viewportMode: 'desktop' | 'tablet' | 'mobile'
  isFullscreen: boolean
  showRulers: boolean
  showGuides: boolean
  keyboardShortcutsEnabled: boolean
  tooltips: Record<string, boolean>
  isDragging: boolean
}

const initialState: UIState = {
  theme: 'light',
  language: 'en',
  notifications: [],
  panels: {
    leftPanel: { isVisible: true, width: 300, position: 'left' },
    rightPanel: { isVisible: true, width: 300, position: 'right' },
    topPanel: { isVisible: true, width: 100, position: 'top' },
    bottomPanel: { isVisible: true, width: 100, position: 'bottom' },
  },
  modals: {},
  loading: false,
  error: null,
  shortcuts: {},
  sidebarOpen: true,
  activePanel: 'components',
  selectedTool: 'select',
  showGrid: true,
  viewportMode: 'desktop',
  isFullscreen: false,
  showRulers: false,
  showGuides: false,
  keyboardShortcutsEnabled: true,
  tooltips: {},
  isDragging: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload
    },
    addNotification: (state, action: PayloadAction<Omit<Notification, 'id'>>) => {
      const notification: Notification = {
        ...action.payload,
        id: `notification_${Date.now()}`,
      }
      state.notifications.push(notification)
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
    clearNotifications: (state) => {
      state.notifications = []
    },
    togglePanel: (state, action: PayloadAction<keyof typeof initialState.panels>) => {
      const panelName = action.payload
      state.panels[panelName].isVisible = !state.panels[panelName].isVisible
    },
    setPanelVisibility: (state, action: PayloadAction<{ panel: keyof typeof initialState.panels; isVisible: boolean }>) => {
      const { panel, isVisible } = action.payload
      state.panels[panel].isVisible = isVisible
    },
    setPanelWidth: (state, action: PayloadAction<{ panel: keyof typeof initialState.panels; width: number }>) => {
      const { panel, width } = action.payload
      state.panels[panel].width = width
    },
    toggleLeftPanel: (state) => {
      state.panels.leftPanel.isVisible = !state.panels.leftPanel.isVisible
    },
    toggleRightPanel: (state) => {
      state.panels.rightPanel.isVisible = !state.panels.rightPanel.isVisible
    },
    toggleTopPanel: (state) => {
      state.panels.topPanel.isVisible = !state.panels.topPanel.isVisible
    },
    toggleBottomPanel: (state) => {
      state.panels.bottomPanel.isVisible = !state.panels.bottomPanel.isVisible
    },
    openModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = true
    },
    closeModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = false
    },
    toggleModal: (state, action: PayloadAction<string>) => {
      state.modals[action.payload] = !state.modals[action.payload]
    },
    setModalState: (state, action: PayloadAction<{ key: string; isOpen: boolean }>) => {
      const { key, isOpen } = action.payload
      state.modals[key] = isOpen
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    setShortcut: (state, action: PayloadAction<{ key: string; enabled: boolean }>) => {
      const { key, enabled } = action.payload
      state.shortcuts[key] = enabled
    },
    toggleShortcut: (state, action: PayloadAction<string>) => {
      state.shortcuts[action.payload] = !state.shortcuts[action.payload]
    },
    resetUI: (state) => {
      Object.assign(state, initialState)
    },
    // Additional actions for GrapesJS interface
    setLeftPanelWidth: (state, action: PayloadAction<number>) => {
      state.panels.leftPanel.width = action.payload
    },
    setLeftPanelActiveTab: (state, action: PayloadAction<'components' | 'layers' | 'assets'>) => {
      // This would be used if we had tab functionality
    },
    setRightPanelWidth: (state, action: PayloadAction<number>) => {
      state.panels.rightPanel.width = action.payload
    },
    setRightPanelActiveTab: (state, action: PayloadAction<'properties' | 'styles' | 'settings'>) => {
      // This would be used if we had tab functionality
    },
    setTopPanelHeight: (state, action: PayloadAction<number>) => {
      state.panels.topPanel.width = action.payload
    },
    setBottomPanelHeight: (state, action: PayloadAction<number>) => {
      state.panels.bottomPanel.width = action.payload
    },
    setBottomPanelActiveTab: (state, action: PayloadAction<'console' | 'preview' | 'code'>) => {
      // This would be used if we had tab functionality
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSelectedTool: (state, action: PayloadAction<'select' | 'move' | 'text'>) => {
      state.selectedTool = action.payload
    },
    toggleGrid: (state) => {
      state.showGrid = !state.showGrid
    },
    setViewportMode: (state, action: PayloadAction<'desktop' | 'tablet' | 'mobile'>) => {
      state.viewportMode = action.payload
    },
    setZoomLevel: (state, action: PayloadAction<number>) => {
      // This is handled by canvas slice but we'll keep it for compatibility
    },
    setFullscreen: (state, action: PayloadAction<boolean>) => {
      state.isFullscreen = action.payload
    },
    toggleRulers: (state) => {
      state.showRulers = !state.showRulers
    },
    toggleGuides: (state) => {
      state.showGuides = !state.showGuides
    },
    setKeyboardShortcutsEnabled: (state, action: PayloadAction<boolean>) => {
      state.keyboardShortcutsEnabled = action.payload
    },
    updateShortcut: (state, action: PayloadAction<{ action: string; shortcut: string }>) => {
      const { action: key, shortcut } = action.payload
      state.shortcuts[key] = true
    },
    toggleTooltip: (state, action: PayloadAction<string>) => {
      state.tooltips[action.payload] = !state.tooltips[action.payload]
    },
    setDragging: (state, action: PayloadAction<boolean>) => {
      state.isDragging = action.payload
    },

  },
})

export const {
  setTheme,
  setLanguage,
  addNotification,
  removeNotification,
  clearNotifications,
  togglePanel,
  setPanelVisibility,
  setPanelWidth,
  toggleLeftPanel,
  toggleRightPanel,
  toggleTopPanel,
  toggleBottomPanel,
  openModal,
  closeModal,
  toggleModal,
  setModalState,
  setLoading,
  setError,
  clearError,
  setShortcut,
  toggleShortcut,
  resetUI,
  setLeftPanelWidth,
  setLeftPanelActiveTab,
  setRightPanelWidth,
  setRightPanelActiveTab,
  setTopPanelHeight,
  setBottomPanelHeight,
  setBottomPanelActiveTab,
  toggleSidebar,
  setSelectedTool,
  toggleGrid,
  setViewportMode,
  setZoomLevel,
  setFullscreen,
  toggleRulers,
  toggleGuides,
  setKeyboardShortcutsEnabled,
  updateShortcut,
  toggleTooltip,
  setDragging,
} = uiSlice.actions

export default uiSlice.reducer
export type { UIState, Notification, Panel }
