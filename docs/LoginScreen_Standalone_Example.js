/**
 * SIMPLIFIED STANDALONE LOGIN SCREEN
 * 
 * This is a simplified version without Redux for reference.
 * The actual implementation uses the Redux version at:
 * src/screens/auth/LoginScreen.tsx
 * 
 * This example shows the core login logic without state management.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Validate email format
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle login
  const handleLogin = async () => {
    // Validation
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      // Call login API
      const response = await axios.post('http://localhost:8000/api/auth/login', {
        email: email.toLowerCase().trim(),
        password: password,
      });

      // Extract data from response
      const { user, accessToken, refreshToken } = response.data;

      // Store JWT tokens in AsyncStorage
      await AsyncStorage.setItem('@tradie_access_token', accessToken);
      await AsyncStorage.setItem('@tradie_refresh_token', refreshToken);
      await AsyncStorage.setItem('@tradie_user_data', JSON.stringify(user));

      // Success - Navigate to Home screen
      // In the actual Redux implementation, this happens automatically
      // navigation.replace('Home');
      
      Alert.alert('Success', 'Login successful!');
      
    } catch (error) {
      // Handle errors
      console.error('Login error:', error);
      
      if (error.response) {
        // Server responded with error
        const message = error.response.data?.message || 'Invalid credentials';
        Alert.alert('Login Failed', message);
      } else if (error.request) {
        // Request made but no response
        Alert.alert('Network Error', 'Please check your internet connection');
      } else {
        // Other errors
        Alert.alert('Error', 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          {/* Header */}
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.loginButton, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.loginButtonText}>Login</Text>
            )}
          </TouchableOpacity>

          {/* Register Link */}
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => navigation.navigate('Register')}
            disabled={loading}
          >
            <Text style={styles.registerButtonText}>
              Don't have an account? <Text style={styles.registerLink}>Sign Up</Text>
            </Text>
          </TouchableOpacity>

          {/* Forgot Password Link */}
          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            disabled={loading}
          >
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1f2937',
    backgroundColor: '#ffffff',
  },
  loginButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  registerButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: 14,
    color: '#6b7280',
  },
  registerLink: {
    color: '#0ea5e9',
    fontWeight: '600',
  },
  forgotPassword: {
    fontSize: 14,
    color: '#0ea5e9',
    textAlign: 'center',
    marginTop: 12,
  },
});

export default LoginScreen;

/**
 * USAGE NOTES:
 * 
 * 1. This is a simplified version for reference only
 * 2. The actual implementation (src/screens/auth/LoginScreen.tsx) uses:
 *    - Redux for state management
 *    - TypeScript for type safety
 *    - Reusable components
 *    - Better error handling
 *    - Automatic navigation
 * 
 * 3. To use this version:
 *    - Replace imports with actual paths
 *    - Update API URL for your backend
 *    - Handle navigation in your app
 * 
 * 4. API Endpoint:
 *    POST http://localhost:8000/api/auth/login
 *    Body: { email: string, password: string }
 *    Response: { user: object, accessToken: string, refreshToken: string }
 * 
 * 5. Stored in AsyncStorage:
 *    - @tradie_access_token
 *    - @tradie_refresh_token
 *    - @tradie_user_data
 */

