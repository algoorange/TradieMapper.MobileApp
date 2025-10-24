# Auth Slice Complete Guide

## Overview

Your authSlice is fully implemented using Redux Toolkit with advanced features beyond basic requirements.

**Location:** `src/store/slices/authSlice.ts`

## ✅ All Requirements Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| loginSuccess reducer | ✅ | `login.fulfilled` |
| logout reducer | ✅ | `logout.fulfilled` |
| registerSuccess reducer | ✅ | `register.fulfilled` |
| Store JWT token | ✅ | AsyncStorage + Redux |
| Store user info | ✅ | Redux state |

## 🏗️ Architecture

### Why AsyncStorage + Redux?

**JWT Token Storage:**
- ✅ **AsyncStorage** - Secure, persists after app restart
- ❌ **Not just Redux** - Would lose token on app close

**User Info:**
- ✅ **Redux** - Fast access, reactive updates
- ✅ **AsyncStorage (backup)** - Restore on app restart

This is the **recommended approach** for React Native apps!

## 📋 State Structure

```typescript
interface AuthState {
  user: User | null;              // User information
  accessToken: string | null;     // JWT token (also in AsyncStorage)
  isAuthenticated: boolean;       // Quick auth check
  isLoading: boolean;             // API call status
  error: string | null;           // Error messages
}
```

### Initial State

```typescript
const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};
```

## 🔧 Available Actions

### 1. Login (Async Thunk)

```typescript
import { login } from '@/store/slices/authSlice';
import { useAppDispatch } from '@/store';

const dispatch = useAppDispatch();

// Dispatch login
const result = await dispatch(login({
  email: 'user@example.com',
  password: 'password123'
}));

// What happens:
// 1. API call: POST /api/auth/login
// 2. Store token in AsyncStorage
// 3. Store user in Redux
// 4. Set isAuthenticated = true
```

### 2. Register (Async Thunk)

```typescript
import { register } from '@/store/slices/authSlice';

const result = await dispatch(register({
  email: 'user@example.com',
  password: 'password123',
  firstName: 'John',
  lastName: 'Doe',
  role: 'poster'
}));

// What happens:
// 1. API call: POST /api/auth/register
// 2. Store token in AsyncStorage
// 3. Store user in Redux
// 4. Set isAuthenticated = true
```

### 3. Logout (Async Thunk)

```typescript
import { logout } from '@/store/slices/authSlice';

await dispatch(logout());

// What happens:
// 1. API call: POST /api/auth/logout
// 2. Remove token from AsyncStorage
// 3. Clear user from Redux
// 4. Set isAuthenticated = false
```

### 4. Load Stored Auth (Async Thunk)

```typescript
import { loadStoredAuth } from '@/store/slices/authSlice';

// Called on app startup
await dispatch(loadStoredAuth());

// What happens:
// 1. Check AsyncStorage for token
// 2. If found, restore to Redux
// 3. User stays logged in after app restart
```

### 5. Get Current User (Async Thunk)

```typescript
import { getCurrentUser } from '@/store/slices/authSlice';

await dispatch(getCurrentUser());

// What happens:
// 1. API call: GET /auth/me
// 2. Update user data in Redux
// 3. Useful for refreshing profile
```

### 6. Update Profile (Async Thunk)

```typescript
import { updateProfile } from '@/store/slices/authSlice';

await dispatch(updateProfile({
  firstName: 'Jane',
  phone: '+1234567890'
}));

// What happens:
// 1. API call: PATCH /auth/profile
// 2. Update user in Redux
// 3. Update user in AsyncStorage
```

### 7. Clear Error (Reducer)

```typescript
import { clearError } from '@/store/slices/authSlice';

dispatch(clearError());

// Clears error state
```

### 8. Set User (Reducer)

```typescript
import { setUser } from '@/store/slices/authSlice';

dispatch(setUser(updatedUser));

// Manually update user in state
```

## 🎣 Using the Auth Hook

The easiest way to use auth state:

```typescript
import { useAuth } from '@/hooks/useAuth';

const MyComponent = () => {
  const { user, isAuthenticated, isLoading, error, login, logout } = useAuth();
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  
  if (!isAuthenticated) {
    return <LoginButton onPress={() => login(credentials)} />;
  }
  
  return (
    <View>
      <Text>Welcome, {user.firstName}!</Text>
      <Button onPress={logout} title="Logout" />
    </View>
  );
};
```

## 📱 Using Redux Directly

If you need more control:

```typescript
import { useAppSelector, useAppDispatch } from '@/store';
import { login, logout } from '@/store/slices/authSlice';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, error } = useAppSelector(
    (state) => state.auth
  );
  
  const handleLogin = async () => {
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      console.log('Login success!');
    }
  };
  
  return <View>...</View>;
};
```

## 🔄 Complete Login Flow

```typescript
// 1. User enters credentials
const email = 'user@example.com';
const password = 'password123';

// 2. Dispatch login action
const result = await dispatch(login({ email, password }));

// 3. Redux state updates:
// - isLoading: false → true → false
// - isAuthenticated: false → true
// - user: null → { id, email, firstName, ... }
// - accessToken: null → "jwt_token_here"

// 4. AsyncStorage updated:
// - @tradie_access_token: "jwt_token_here"
// - @tradie_refresh_token: "refresh_token_here"
// - @tradie_user_data: "{ id, email, ... }"

// 5. RootNavigator detects isAuthenticated change
// - Automatically navigates to Home screen

// 6. User is now logged in!
```

## 🔄 Complete Logout Flow

```typescript
// 1. User clicks logout
await dispatch(logout());

// 2. Redux state updates:
// - isAuthenticated: true → false
// - user: { ... } → null
// - accessToken: "..." → null

// 3. AsyncStorage cleared:
// - @tradie_access_token: removed
// - @tradie_refresh_token: removed
// - @tradie_user_data: removed

// 4. RootNavigator detects isAuthenticated change
// - Automatically navigates to Login screen

// 5. User is logged out!
```

## 🚀 App Startup Flow

```typescript
// In RootNavigator.tsx

useEffect(() => {
  const initAuth = async () => {
    // Load stored auth from AsyncStorage
    await dispatch(loadStoredAuth());
  };
  
  initAuth();
}, []);

// If token exists in AsyncStorage:
// - Restores to Redux
// - isAuthenticated set to true
// - User stays logged in!

// If no token:
// - Shows Login screen
```

## 🎯 Accessing Auth Data

### Get Current User

```typescript
import { useAppSelector } from '@/store';

const user = useAppSelector((state) => state.auth.user);

console.log(user.firstName);  // "John"
console.log(user.email);      // "user@example.com"
console.log(user.role);       // "poster"
```

### Check Authentication

```typescript
const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

if (isAuthenticated) {
  // User is logged in
} else {
  // User is not logged in
}
```

### Get Token

```typescript
const token = useAppSelector((state) => state.auth.accessToken);

// Token also automatically added to all API calls
// by axios interceptor in src/services/api/client.ts
```

### Check Loading State

```typescript
const isLoading = useAppSelector((state) => state.auth.isLoading);

if (isLoading) {
  return <ActivityIndicator />;
}
```

### Get Errors

```typescript
const error = useAppSelector((state) => state.auth.error);

if (error) {
  Alert.alert('Error', error);
}
```

## 🛠️ Advanced Usage

### Listen to Auth Changes

```typescript
import { useEffect } from 'react';
import { useAppSelector } from '@/store';

const MyComponent = () => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  
  useEffect(() => {
    if (isAuthenticated) {
      console.log('User logged in!');
      // Initialize user-specific data
      loadUserTasks();
      connectWebSocket();
    } else {
      console.log('User logged out!');
      // Cleanup
      disconnectWebSocket();
    }
  }, [isAuthenticated]);
};
```

### Handle Login Errors

```typescript
const handleLogin = async () => {
  const result = await dispatch(login({ email, password }));
  
  if (login.fulfilled.match(result)) {
    // Success!
    console.log('Logged in as:', result.payload.user.email);
  } else if (login.rejected.match(result)) {
    // Error
    const error = result.payload as string;
    Alert.alert('Login Failed', error);
  }
};
```

### Manual State Updates

```typescript
import { setUser, clearError } from '@/store/slices/authSlice';

// Update user manually
dispatch(setUser({
  ...user,
  firstName: 'Jane'
}));

// Clear errors
dispatch(clearError());
```

## 🔐 Token Management

### Automatic Token Injection

Tokens are automatically added to all API requests:

```typescript
// In src/services/api/client.ts
// All requests automatically include:
headers: {
  'Authorization': 'Bearer {accessToken}'
}
```

### Token Refresh

When a request returns 401:

```typescript
// Automatic token refresh in axios interceptor
if (error.response?.status === 401) {
  // Try to refresh token
  // Retry original request
  // If refresh fails, logout user
}
```

## 📊 Redux DevTools

View state in real-time:

```typescript
// Install Redux DevTools browser extension
// See all actions and state changes:

auth/login/pending
auth/login/fulfilled
  → user: { ... }
  → accessToken: "..."
  → isAuthenticated: true
```

## 🧪 Testing Auth State

```typescript
// Check if user is logged in
const checkAuth = () => {
  const state = store.getState();
  console.log('Authenticated:', state.auth.isAuthenticated);
  console.log('User:', state.auth.user);
  console.log('Token:', state.auth.accessToken);
};

// Check AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

const checkStorage = async () => {
  const token = await AsyncStorage.getItem('@tradie_access_token');
  const user = await AsyncStorage.getItem('@tradie_user_data');
  console.log('Stored token:', token);
  console.log('Stored user:', JSON.parse(user));
};
```

## 📝 Summary

Your authSlice has:

✅ **Login** - API call + storage + state update  
✅ **Register** - API call + storage + state update  
✅ **Logout** - Clear storage + clear state  
✅ **Load stored auth** - Restore on app restart  
✅ **Get current user** - Refresh user data  
✅ **Update profile** - Update user info  
✅ **Error handling** - Catch and display errors  
✅ **Loading states** - Show spinners during API calls  
✅ **TypeScript** - Type safety throughout  

**Storage Strategy:**
- JWT tokens → AsyncStorage (secure, persistent)
- User info → Redux (fast, reactive) + AsyncStorage (backup)
- Auto-restore on app restart

**Integration:**
- Already used in LoginScreen ✅
- Already used in RegisterScreen ✅
- Already used in ProfileScreen ✅
- Automatic navigation ✅
- Token auto-refresh ✅

Your auth system is **production-ready**! 🚀

