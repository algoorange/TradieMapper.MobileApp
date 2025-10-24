/**
 * SIMPLIFIED AUTH SLICE EXAMPLE
 * 
 * This is a basic version showing what you requested.
 * The actual implementation (src/store/slices/authSlice.ts) is much better!
 * 
 * This example shows the minimal requirements:
 * - loginSuccess reducer
 * - logout reducer  
 * - registerSuccess reducer
 * - Store JWT and user in Redux
 */

import { createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

// Create the slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Login success
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    
    // Register success
    registerSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    
    // Logout
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

// Export actions
export const { loginSuccess, registerSuccess, logout } = authSlice.actions;

// Export reducer
export default authSlice.reducer;

/**
 * USAGE EXAMPLE:
 */

// In LoginScreen.js
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/authSlice';
import axios from 'axios';

const LoginScreen = () => {
  const dispatch = useDispatch();
  
  const handleLogin = async () => {
    try {
      // Call API
      const response = await axios.post('/api/auth/login', {
        email,
        password
      });
      
      // Store in Redux
      dispatch(loginSuccess({
        user: response.data.user,
        token: response.data.accessToken
      }));
      
      // Navigate to home
      navigation.navigate('Home');
      
    } catch (error) {
      console.error(error);
    }
  };
};

// In RegisterScreen.js
import { registerSuccess } from '../store/authSlice';

const RegisterScreen = () => {
  const dispatch = useDispatch();
  
  const handleRegister = async () => {
    try {
      const response = await axios.post('/api/auth/register', formData);
      
      dispatch(registerSuccess({
        user: response.data.user,
        token: response.data.accessToken
      }));
      
      navigation.navigate('Home');
      
    } catch (error) {
      console.error(error);
    }
  };
};

// In any component - access auth state
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated } = useSelector((state) => state.auth);
  
  const handleLogout = () => {
    dispatch(logout());
    navigation.navigate('Login');
  };
  
  return (
    <View>
      {isAuthenticated ? (
        <>
          <Text>Welcome, {user.firstName}!</Text>
          <Button title="Logout" onPress={handleLogout} />
        </>
      ) : (
        <Text>Not logged in</Text>
      )}
    </View>
  );
};

/**
 * STORE CONFIGURATION:
 * 
 * In store/index.js:
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

/**
 * WHY THE ACTUAL IMPLEMENTATION IS BETTER:
 * 
 * The real authSlice.ts includes:
 * 
 * 1. Async Thunks - Handle API calls automatically
 * 2. AsyncStorage - Persist token after app close
 * 3. Loading States - Show spinners during API calls
 * 4. Error Handling - Catch and display errors
 * 5. Token Refresh - Auto-refresh expired tokens
 * 6. TypeScript - Type safety and autocomplete
 * 7. Load Stored Auth - Restore login on app restart
 * 8. Update Profile - Update user data
 * 9. Get Current User - Refresh user from API
 * 
 * This simple version only stores in Redux, which means:
 * ❌ Token lost when app closes
 * ❌ No loading states
 * ❌ No error handling
 * ❌ Manual API calls everywhere
 * ❌ No token refresh
 * 
 * The actual implementation is production-ready!
 */

