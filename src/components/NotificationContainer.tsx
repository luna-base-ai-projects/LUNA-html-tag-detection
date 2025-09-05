
/**
 * NotificationContainer Component - Displays system notifications
 */

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useUI } from '../hooks/useUI';

export const NotificationContainer: React.FC = () => {
  const { ui, actions } = useUI();

  if (ui.notifications.length === 0) {
    return null;
  }

  return (
    <div className="notification-container">
      {ui.notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification notification-${notification.type}`}
        >
          <div className="notification-content">
            {notification.message}
          </div>
          <button
            className="notification-close"
            onClick={() => actions.removeNotification(notification.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};
