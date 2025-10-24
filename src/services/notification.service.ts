import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiClient } from './api';

// Configure how notifications are handled when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

interface PushTokenData {
  token: string;
  deviceId: string;
  platform: 'ios' | 'android' | 'web';
}

class NotificationService {
  private notificationListener: Notifications.Subscription | null = null;
  private responseListener: Notifications.Subscription | null = null;
  private pushToken: string | null = null;

  /**
   * Initialize notification service
   * - Request permissions
   * - Get push token
   * - Save to backend
   * - Set up listeners
   */
  async initialize(userId: string): Promise<string | null> {
    try {
      // Request permissions
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        console.log('Notification permissions not granted');
        return null;
      }

      // Get push token
      const token = await this.registerForPushNotifications();
      if (!token) {
        console.log('Failed to get push token');
        return null;
      }

      this.pushToken = token;

      // Save token to backend
      await this.savePushTokenToBackend(userId, token);

      // Set up listeners
      this.setupNotificationListeners();

      // Store token locally
      await AsyncStorage.setItem('expoPushToken', token);

      return token;
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
      return null;
    }
  }

  /**
   * Request notification permissions
   */
  async requestPermissions(): Promise<boolean> {
    if (!Device.isDevice) {
      console.log('Must use physical device for push notifications');
      return false;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Enable notifications to receive updates about your tasks, messages, and offers.',
        [{ text: 'OK' }]
      );
      return false;
    }

    return true;
  }

  /**
   * Get Expo push token
   */
  async registerForPushNotifications(): Promise<string | null> {
    try {
      if (!Device.isDevice) {
        console.log('Must use physical device for push notifications');
        return null;
      }

      // Get Expo push token
      const tokenData = await Notifications.getExpoPushTokenAsync({
        projectId: 'your-project-id', // Replace with your Expo project ID from app.json
      });

      const token = tokenData.data;

      // Android-specific channel setup
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#0ea5e9',
        });

        // Create channels for different notification types
        await Notifications.setNotificationChannelAsync('offers', {
          name: 'New Offers',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#10b981',
          sound: 'default',
        });

        await Notifications.setNotificationChannelAsync('messages', {
          name: 'Messages',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#0ea5e9',
          sound: 'default',
        });

        await Notifications.setNotificationChannelAsync('tasks', {
          name: 'Task Updates',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#f59e0b',
          sound: 'default',
        });
      }

      return token;
    } catch (error) {
      console.error('Error getting push token:', error);
      return null;
    }
  }

  /**
   * Save push token to backend
   */
  async savePushTokenToBackend(userId: string, token: string): Promise<void> {
    try {
      const deviceId = Device.modelName || 'unknown';
      const platform = Platform.OS as 'ios' | 'android' | 'web';

      const data: PushTokenData = {
        token,
        deviceId,
        platform,
      };

      await apiClient.post(`/users/${userId}/push-token`, data);
      console.log('Push token saved to backend successfully');
    } catch (error: any) {
      console.error('Failed to save push token to backend:', error);
      // Don't throw - we still want notifications to work locally
    }
  }

  /**
   * Set up notification listeners
   */
  setupNotificationListeners() {
    // Listener for notifications received while app is in foreground
    this.notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('📬 Notification received (foreground):', notification);
        this.handleForegroundNotification(notification);
      }
    );

    // Listener for when user taps on notification
    this.responseListener = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log('👆 Notification tapped:', response);
        this.handleNotificationResponse(response);
      }
    );
  }

  /**
   * Handle notification when app is in foreground
   */
  handleForegroundNotification(notification: Notifications.Notification) {
    const { title, body, data } = notification.request.content;

    // Show in-app alert
    Alert.alert(
      title || 'New Notification',
      body || '',
      [
        { text: 'Dismiss', style: 'cancel' },
        {
          text: 'View',
          onPress: () => this.navigateToNotificationScreen(data),
        },
      ]
    );
  }

  /**
   * Handle notification response (when user taps notification)
   */
  handleNotificationResponse(response: Notifications.NotificationResponse) {
    const data = response.notification.request.content.data;
    this.navigateToNotificationScreen(data);
  }

  /**
   * Navigate to appropriate screen based on notification data
   */
  navigateToNotificationScreen(data: any) {
    // Import navigation helper dynamically to avoid circular dependencies
    import('../navigation/navigationRef').then((module) => {
      module.handleNotificationNavigation(data);
    });
  }

  /**
   * Schedule a local notification (for testing)
   */
  async scheduleLocalNotification(
    title: string,
    body: string,
    data?: any,
    seconds: number = 1
  ): Promise<string> {
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
        sound: true,
      },
      trigger: { seconds },
    });

    return notificationId;
  }

  /**
   * Send a test notification immediately
   */
  async sendTestNotification(type: 'offer' | 'message' | 'task') {
    const notifications = {
      offer: {
        title: '🎯 New Offer Received!',
        body: 'John Doe offered $150 for your task',
        data: { type: 'new_offer', taskId: 'test-123' },
      },
      message: {
        title: '💬 New Message',
        body: 'You have a new message from Jane',
        data: { type: 'new_message', chatRoomId: 'chat-456' },
      },
      task: {
        title: '✅ Task Completed!',
        body: 'Your task "Fix Kitchen Faucet" has been completed',
        data: { type: 'task_completed', taskId: 'task-789' },
      },
    };

    const notification = notifications[type];
    await this.scheduleLocalNotification(
      notification.title,
      notification.body,
      notification.data,
      1
    );
  }

  /**
   * Cancel all scheduled notifications
   */
  async cancelAllNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  /**
   * Get badge count
   */
  async getBadgeCount(): Promise<number> {
    return await Notifications.getBadgeCountAsync();
  }

  /**
   * Set badge count
   */
  async setBadgeCount(count: number) {
    await Notifications.setBadgeCountAsync(count);
  }

  /**
   * Clear badge count
   */
  async clearBadgeCount() {
    await Notifications.setBadgeCountAsync(0);
  }

  /**
   * Remove all delivered notifications
   */
  async dismissAllNotifications() {
    await Notifications.dismissAllNotificationsAsync();
  }

  /**
   * Clean up listeners
   */
  cleanup() {
    if (this.notificationListener) {
      Notifications.removeNotificationSubscription(this.notificationListener);
    }
    if (this.responseListener) {
      Notifications.removeNotificationSubscription(this.responseListener);
    }
  }

  /**
   * Get current push token
   */
  getPushToken(): string | null {
    return this.pushToken;
  }

  /**
   * Check if notifications are enabled
   */
  async areNotificationsEnabled(): Promise<boolean> {
    const settings = await Notifications.getPermissionsAsync();
    return settings.status === 'granted';
  }
}

export default new NotificationService();

