import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from '@/types';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * Navigate to a screen from anywhere in the app
 */
export function navigate(name: keyof RootStackParamList, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name as never, params as never);
  }
}

/**
 * Go back
 */
export function goBack() {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
}

/**
 * Handle notification navigation based on type
 */
export function handleNotificationNavigation(data: any) {
  if (!navigationRef.isReady()) {
    console.log('Navigation not ready');
    return;
  }

  const { type, taskId, chatRoomId, bidId } = data;

  switch (type) {
    case 'new_offer':
    case 'new_bid':
      if (taskId) {
        navigate('TaskDetail', { taskId });
      }
      break;

    case 'new_message':
      if (chatRoomId) {
        navigate('Chat', { chatRoomId });
      }
      break;

    case 'task_accepted':
    case 'task_completed':
    case 'task_updated':
      if (taskId) {
        navigate('TaskDetail', { taskId });
      }
      break;

    case 'bid_accepted':
    case 'bid_rejected':
      if (taskId) {
        navigate('TaskDetail', { taskId });
      }
      break;

    default:
      console.log('Unknown notification type:', type);
  }
}

