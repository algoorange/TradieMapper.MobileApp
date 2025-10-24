import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/types';
import { useAuthContext } from '@/context/AuthContext';
import { navigationRef } from './navigationRef';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import SplashScreen from '@/screens/auth/SplashScreen';

// Additional screens
import TaskDetailScreen from '@/screens/task/TaskDetailScreen';
import CreateTaskScreen from '@/screens/task/CreateTaskScreen';
import EditTaskScreen from '@/screens/task/EditTaskScreen';
import ProfileDetailScreen from '@/screens/profile/ProfileDetailScreen';
import EditProfileScreen from '@/screens/profile/EditProfileScreen';
import ChatScreen from '@/screens/chat/ChatScreen';
import BidListScreen from '@/screens/bid/BidListScreen';
import ReviewsScreen from '@/screens/review/ReviewsScreen';
import WriteReviewScreen from '@/screens/review/WriteReviewScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuthContext();

  // Show splash screen while checking auth
  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabNavigator} />
            <Stack.Screen
              name="TaskDetail"
              component={TaskDetailScreen}
              options={{ headerShown: true, title: 'Task Details' }}
            />
            <Stack.Screen
              name="CreateTask"
              component={CreateTaskScreen}
              options={{ headerShown: true, title: 'Create Task' }}
            />
            <Stack.Screen
              name="EditTask"
              component={EditTaskScreen}
              options={{ headerShown: true, title: 'Edit Task' }}
            />
            <Stack.Screen
              name="Profile"
              component={ProfileDetailScreen}
              options={{ headerShown: true, title: 'Profile' }}
            />
            <Stack.Screen
              name="EditProfile"
              component={EditProfileScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Chat"
              component={ChatScreen}
              options={{ headerShown: true, title: 'Chat' }}
            />
            <Stack.Screen
              name="BidList"
              component={BidListScreen}
              options={{ headerShown: true, title: 'Bids' }}
            />
            <Stack.Screen
              name="Reviews"
              component={ReviewsScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="WriteReview"
              component={WriteReviewScreen}
              options={{ headerShown: false }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;

