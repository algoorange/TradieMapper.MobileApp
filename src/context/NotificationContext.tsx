import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import notificationService from '@/services/notification.service';
import { useAuthContext } from './AuthContext';

interface NotificationContextType {
  pushToken: string | null;
  isNotificationsEnabled: boolean;
  initializeNotifications: () => Promise<void>;
  sendTestNotification: (type: 'offer' | 'message' | 'task') => Promise<void>;
  clearBadge: () => Promise<void>;
  getBadgeCount: () => Promise<number>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated } = useAuthContext();
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false);

  // Initialize notifications when user logs in
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      initializeNotifications();
    } else {
      // Cleanup when user logs out
      notificationService.cleanup();
      setPushToken(null);
      setIsNotificationsEnabled(false);
    }
  }, [isAuthenticated, user?.id]);

  const initializeNotifications = useCallback(async () => {
    if (!user?.id) return;

    try {
      const token = await notificationService.initialize(user.id);
      setPushToken(token);

      const enabled = await notificationService.areNotificationsEnabled();
      setIsNotificationsEnabled(enabled);

      console.log('✅ Notifications initialized:', { token, enabled });
    } catch (error) {
      console.error('❌ Failed to initialize notifications:', error);
    }
  }, [user?.id]);

  const sendTestNotification = useCallback(async (type: 'offer' | 'message' | 'task') => {
    await notificationService.sendTestNotification(type);
  }, []);

  const clearBadge = useCallback(async () => {
    await notificationService.clearBadgeCount();
  }, []);

  const getBadgeCount = useCallback(async (): Promise<number> => {
    return await notificationService.getBadgeCount();
  }, []);

  const value: NotificationContextType = {
    pushToken,
    isNotificationsEnabled,
    initializeNotifications,
    sendTestNotification,
    clearBadge,
    getBadgeCount,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

