
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { 
  toggleLeftPanel, 
  setLeftPanelWidth, 
  setLeftPanelActiveTab, 
  toggleRightPanel, 
  setRightPanelWidth, 
  setRightPanelActiveTab, 
  toggleTopPanel, 
  setTopPanelHeight, 
  toggleBottomPanel, 
  setBottomPanelHeight, 
  setBottomPanelActiveTab, 
  setTheme, 
  setLanguage, 
  addNotification, 
  removeNotification, 
  clearNotifications, 
  toggleModal, 
  setModalState, 
  toggleTooltip, 
  setFullscreen, 
  toggleRulers, 
  toggleGuides, 
  setKeyboardShortcutsEnabled, 
  updateShortcut, 
  resetUI,
  setSelectedTool,
  toggleGrid,
  setViewportMode,
  setZoomLevel,
  toggleSidebar
} from '../store/slices/uiSlice'
import type { UIState, Notification, Panel } from '../store/slices/uiSlice'

export const useUI = () => {
  const dispatch = useAppDispatch()
  const ui = useAppSelector((state) => state.ui)

  const actions = {
    toggleLeftPanel: () => dispatch(toggleLeftPanel()),
    setLeftPanelWidth: (width: number) => dispatch(setLeftPanelWidth(width)),
    setLeftPanelActiveTab: (tab: 'components' | 'layers' | 'assets') => 
      dispatch(setLeftPanelActiveTab(tab)),
    toggleRightPanel: () => dispatch(toggleRightPanel()),
    setRightPanelWidth: (width: number) => dispatch(setRightPanelWidth(width)),
    setRightPanelActiveTab: (tab: 'properties' | 'styles' | 'settings') => 
      dispatch(setRightPanelActiveTab(tab)),
    toggleTopPanel: () => dispatch(toggleTopPanel()),
    setTopPanelHeight: (height: number) => dispatch(setTopPanelHeight(height)),
    toggleBottomPanel: () => dispatch(toggleBottomPanel()),
    setBottomPanelHeight: (height: number) => dispatch(setBottomPanelHeight(height)),
    setBottomPanelActiveTab: (tab: 'console' | 'preview' | 'code') => 
      dispatch(setBottomPanelActiveTab(tab)),
    setTheme: (theme: 'light' | 'dark') => dispatch(setTheme(theme)),
    setLanguage: (language: string) => dispatch(setLanguage(language)),
    addNotification: (notification: Omit<Notification, 'id'>) => 
      dispatch(addNotification(notification)),
    removeNotification: (id: string) => dispatch(removeNotification(id)),
    clearNotifications: () => dispatch(clearNotifications()),
    toggleModal: (key: string) => dispatch(toggleModal(key)),
    setModalState: (key: string, isOpen: boolean) => dispatch(setModalState({ key, isOpen })),
    toggleTooltip: (key: string) => dispatch(toggleTooltip(key)),
    setFullscreen: (isFullscreen: boolean) => dispatch(setFullscreen(isFullscreen)),
    toggleRulers: () => dispatch(toggleRulers()),
    toggleGuides: () => dispatch(toggleGuides()),
    setKeyboardShortcutsEnabled: (enabled: boolean) => dispatch(setKeyboardShortcutsEnabled(enabled)),
    updateShortcut: (action: string, shortcut: string) => dispatch(updateShortcut({ action, shortcut })),
    resetUI: () => dispatch(resetUI()),
    setSelectedTool: (tool: 'select' | 'move' | 'text') => dispatch(setSelectedTool(tool)),
    toggleGrid: () => dispatch(toggleGrid()),
    setViewportMode: (mode: 'desktop' | 'tablet' | 'mobile') => dispatch(setViewportMode(mode)),
    setZoomLevel: (level: number) => dispatch(setZoomLevel(level)),
    toggleSidebar: () => dispatch(toggleSidebar()),
  }

  const selectors = {
    getPanels: () => ui.panels as Panel,
    getTheme: () => ui.theme,
    getLanguage: () => ui.language,
    getShortcuts: () => ui.shortcuts,
    getNotifications: () => ui.notifications as Notification[],
    getModalState: (key: string) => ui.modals[key] || false,
    getTooltipState: (key: string) => ui.tooltips[key] || false,
    isFullscreen: () => ui.isFullscreen,
    showRulers: () => ui.showRulers,
    showGuides: () => ui.showGuides,
    keyboardShortcutsEnabled: () => ui.keyboardShortcutsEnabled,
    getShortcut: (action: string) => ui.shortcuts[action],
    getNotificationsByType: (type: 'info' | 'success' | 'warning' | 'error') => 
      ui.notifications.filter(n => n.type === type),
  }

  return {
    ui: ui as UIState,
    actions,
    selectors,
  }
}
