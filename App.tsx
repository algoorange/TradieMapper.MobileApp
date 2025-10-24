import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { AuthProvider } from './src/context/AuthContext';
import { NotificationProvider } from './src/context/NotificationContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <NotificationProvider>
          <StatusBar style="auto" />
          <RootNavigator />
        </NotificationProvider>
      </AuthProvider>
    </Provider>
  );
}

