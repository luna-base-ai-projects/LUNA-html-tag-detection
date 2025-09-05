
/**
 * Sidebar Component - Left sidebar with component library and property panel
 */

import React from 'react';
import { useUI } from '../hooks/useUI';
import { ComponentLibrary } from './ComponentLibrary';
import { PropertyPanel } from './PropertyPanel';

export const Sidebar: React.FC = () => {
  const { ui } = useUI();

  if (!ui.sidebarOpen) {
    return null;
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        {ui.activePanel === 'components' ? 'Component Library' : 'Properties'}
      </div>
      <div className="sidebar-content">
        {ui.activePanel === 'components' && <ComponentLibrary />}
        {ui.activePanel === 'properties' && <PropertyPanel />}
      </div>
    </div>
  );
};
