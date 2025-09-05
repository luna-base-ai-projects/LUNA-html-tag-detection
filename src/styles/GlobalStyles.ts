
/**
 * Global Styles - Application-wide styled components
 */

import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    color: #333;
    background-color: #f5f5f5;
    overflow: hidden;
  }

  #root {
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* Canvas Styles */
  .canvas-container {
    flex: 1;
    position: relative;
    overflow: hidden;
    background: #ffffff;
    background-image: 
      linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 20px 20px;
  }

  .canvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transform-origin: 0 0;
  }

  /* Component Styles */
  .component {
    position: absolute;
    min-width: 50px;
    min-height: 20px;
    padding: 8px;
    border: 1px solid transparent;
    cursor: move;
    user-select: none;
  }

  .component:hover {
    border-color: #007bff;
  }

  .component.selected {
    border-color: #007bff;
    outline: 2px solid #007bff;
    outline-offset: 2px;
  }

  .component.dragging {
    opacity: 0.5;
    cursor: grabbing;
  }

  /* Resize Handles */
  .resize-handle {
    position: absolute;
    width: 8px;
    height: 8px;
    background: #007bff;
    border: 1px solid #fff;
    border-radius: 50%;
  }

  .resize-handle-nw { top: -4px; left: -4px; cursor: nw-resize; }
  .resize-handle-ne { top: -4px; right: -4px; cursor: ne-resize; }
  .resize-handle-sw { bottom: -4px; left: -4px; cursor: sw-resize; }
  .resize-handle-se { bottom: -4px; right: -4px; cursor: se-resize; }

  /* Sidebar Styles */
  .sidebar {
    width: 300px;
    background: #fff;
    border-right: 1px solid #e0e0e0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .sidebar-header {
    padding: 16px;
    border-bottom: 1px solid #e0e0e0;
    font-weight: 600;
  }

  .sidebar-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }

  /* Component Library Styles */
  .component-library {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 12px;
  }

  .component-item {
    padding: 12px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s ease;
    background: #fff;
  }

  .component-item:hover {
    border-color: #007bff;
    box-shadow: 0 2px 4px rgba(0, 123, 255, 0.1);
  }

  .component-item.dragging {
    opacity: 0.5;
  }

  /* Property Panel Styles */
  .property-panel {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .property-group {
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    overflow: hidden;
  }

  .property-group-header {
    padding: 12px;
    background: #f8f9fa;
    font-weight: 600;
    border-bottom: 1px solid #e0e0e0;
  }

  .property-group-content {
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .property-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .property-label {
    flex: 1;
    font-size: 14px;
    color: #666;
  }

  .property-input {
    flex: 2;
    padding: 6px 8px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    font-size: 14px;
  }

  .property-input:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.1);
  }

  /* Toolbar Styles */
  .toolbar {
    height: 48px;
    background: #fff;
    border-bottom: 1px solid #e0e0e0;
    display: flex;
    align-items: center;
    padding: 0 16px;
    gap: 8px;
  }

  .tool-button {
    padding: 8px 12px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    background: #fff;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
  }

  .tool-button:hover {
    background: #f8f9fa;
    border-color: #007bff;
  }

  .tool-button.active {
    background: #007bff;
    color: #fff;
    border-color: #007bff;
  }

  /* Viewport Switcher Styles */
  .viewport-switcher {
    display: flex;
    gap: 4px;
    background: #f8f9fa;
    padding: 4px;
    border-radius: 4px;
  }

  .viewport-button {
    padding: 6px 12px;
    border: none;
    background: transparent;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.2s ease;
  }

  .viewport-button:hover {
    background: #e9ecef;
  }

  .viewport-button.active {
    background: #007bff;
    color: #fff;
  }

  /* Notification Styles */
  .notification-container {
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .notification {
    padding: 12px 16px;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    min-width: 300px;
    animation: slideIn 0.3s ease;
  }

  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  .notification.info {
    background: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
  }

  .notification.success {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  }

  .notification.warning {
    background: #fff3cd;
    color: #856404;
    border: 1px solid #ffeaa7;
  }

  .notification.error {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }

  /* Loading Spinner */
  .spinner {
    width: 20px;
    height: 20px;
    border: 2px solid #f3f3f3;
    border-top: 2px solid #007bff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Modal Styles */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .modal {
    background: #fff;
    border-radius: 8px;
    padding: 24px;
    max-width: 500px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }

  .modal-header {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
  }

  .modal-content {
    margin-bottom: 24px;
  }

  .modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .modal-button {
    padding: 8px 16px;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    background: #fff;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.2s ease;
  }

  .modal-button:hover {
    background: #f8f9fa;
  }

  .modal-button.primary {
    background: #007bff;
    color: #fff;
    border-color: #007bff;
  }

  .modal-button.primary:hover {
    background: #0056b3;
  }
`;
