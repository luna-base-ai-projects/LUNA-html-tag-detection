

import { useAppSelector, useAppDispatch } from '../store/hooks'
import { 
  addComponent, 
  updateComponent, 
  removeComponent, 
  setSelectedComponentIds,
  setSelectedComponent,
  clearSelection,
  saveToHistory,
  undo,
  redo,
} from '../store/slices/componentsSlice'
import type { Component, ComponentsState } from '../store/slices/componentsSlice'

export const useComponents = () => {
  const dispatch = useAppDispatch()
  const components = useAppSelector((state) => state.components)

  const actions = {
    addComponent: (component: Component) => dispatch(addComponent(component)),
    updateComponent: (id: string, updates: Partial<Component>) => 
      dispatch(updateComponent({ id, updates })),
    removeComponent: (id: string) => dispatch(removeComponent(id)),
    setSelectedComponentIds: (ids: string[]) => dispatch(setSelectedComponentIds(ids)),
    setSelectedComponent: (id: string | null) => dispatch(setSelectedComponent(id)),
    clearSelection: () => dispatch(clearSelection()),
    saveToHistory: () => dispatch(saveToHistory()),
    undo: () => dispatch(undo()),
    redo: () => dispatch(redo()),
  }

  const getters = {
    getComponentById: (id: string) => components.components[id],
    getSelectedComponents: () => 
      components.selectedComponentIds.map(id => components.components[id]).filter(Boolean),
    getComponentsByParentId: (parentId: string | null) => 
      Object.values(components.components).filter(comp => comp.parentId === parentId),
    getVisibleComponents: () => 
      Object.values(components.components).filter(comp => comp.isVisible),
    canUndo: components.currentHistoryIndex > 0,
    canRedo: components.currentHistoryIndex < components.history.length - 1,
    historySize: components.history.length,
    currentHistoryIndex: components.currentHistoryIndex,
  }

  return {
    components: components as ComponentsState,
    actions,
    getters,
  }
}
