import apiClient from './client';

export interface PushTokenData {
  token: string;
  deviceId: string;
  platform: 'ios' | 'android' | 'web';
}

const userService = {
  /**
   * Save push notification token to backend
   */
  savePushToken: async (userId: string, data: PushTokenData): Promise<void> => {
    await apiClient.post(`/users/${userId}/push-token`, data);
  },

  /**
   * Remove push notification token from backend
   */
  removePushToken: async (userId: string, token: string): Promise<void> => {
    await apiClient.delete(`/users/${userId}/push-token`, {
      data: { token },
    });
  },

  /**
   * Get user notification preferences
   */
  getNotificationPreferences: async (userId: string): Promise<any> => {
    const response = await apiClient.get(`/users/${userId}/notification-preferences`);
    return response.data;
  },

  /**
   * Update user notification preferences
   */
  updateNotificationPreferences: async (
    userId: string,
    preferences: {
      newOffers?: boolean;
      newMessages?: boolean;
      taskUpdates?: boolean;
      bidUpdates?: boolean;
    }
  ): Promise<any> => {
    const response = await apiClient.patch(`/users/${userId}/notification-preferences`, preferences);
    return response.data;
  },
};

export default userService;

