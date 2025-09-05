
/**
 * useUndoRedo Hook - Undo/redo functionality
 */

import { useCallback, useEffect } from 'react';
import { useComponents } from './useComponents';

export const useUndoRedo = () => {
  const { actions, getters } = useComponents();

  const undo = useCallback(() => {
    if (getters.canUndo) {
      actions.undo();
    }
  }, [actions, getters.canUndo]);

  const redo = useCallback(() => {
    if (getters.canRedo) {
      actions.redo();
    }
  }, [actions, getters.canRedo]);

  const saveState = useCallback(() => {
    actions.saveToHistory();
  }, [actions]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Z for undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      
      // Ctrl/Cmd + Shift + Z or Ctrl/Cmd + Y for redo
      if ((e.ctrlKey || e.metaKey) && ((e.shiftKey && e.key === 'z') || e.key === 'y')) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return {
    undo,
    redo,
    saveState,
    canUndo: getters.canUndo,
    canRedo: getters.canRedo,
    historySize: getters.historySize,
    currentHistoryIndex: getters.currentHistoryIndex,
  };
};
