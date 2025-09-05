
/**
 * useDragAndDrop Hook - Drag and drop functionality
 */

import { useCallback, useRef } from 'react';
import { useComponents } from './useComponents';
import { useUI } from './useUI';

interface DragAndDropOptions {
  onDrop?: (any, position: { x: number; y: number }) => void;
  onDragStart?: (data: any) => void;
  onDragEnd?: () => void;
}

export const useDragAndDrop = (options: DragAndDropOptions = {}) => {
  const { actions: componentActions } = useComponents();
  const { actions: uiActions } = useUI();
  const dragDataRef = useRef<any>(null);

  const handleDragStart = useCallback((data: any) => {
    dragDataRef.current = data;
    uiActions.setDragging(true);
    options.onDragStart?.(data);
  }, [options, uiActions]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    
    if (!dragDataRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dropData = {
      ...dragDataRef.current,
      position: { x, y },
    };

    options.onDrop?.(dropData, { x, y });
    uiActions.setDragging(false);
    dragDataRef.current = null;
    options.onDragEnd?.();
  }, [options, uiActions]);

  const handleDragEnd = useCallback(() => {
    uiActions.setDragging(false);
    dragDataRef.current = null;
    options.onDragEnd?.();
  }, [options, uiActions]);

  const makeDraggable = useCallback((element: HTMLElement, data: any) => {
    element.draggable = true;
    element.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData('text/plain', JSON.stringify(data));
      handleDragStart(data);
    });
    element.addEventListener('dragend', handleDragEnd);
  }, [handleDragStart, handleDragEnd]);

  const makeDroppable = useCallback((element: HTMLElement) => {
    element.addEventListener('dragover', handleDragOver as any);
    element.addEventListener('drop', handleDrop as any);
  }, [handleDragOver, handleDrop]);

  return {
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
    makeDraggable,
    makeDroppable,
    isDragging: uiActions.setDragging,
  };
};
