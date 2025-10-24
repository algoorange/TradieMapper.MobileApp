/**
 * SIMPLIFIED STANDALONE REGISTER SCREEN
 * 
 * This is a simplified version without TypeScript/Redux for reference.
 * The actual implementation uses the TypeScript version at:
 * src/screens/auth/RegisterScreen.tsx
 * 
 * This example shows the core registration logic.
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
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import axios from 'axios';

const RegisterScreen = ({ navigation }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('poster'); // poster, tasker, or both
  const [loading, setLoading] = useState(false);

  // Validate email format
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate password strength
  const isValidPassword = (password) => {
    if (password.length < 8) return false;
    if (!/[A-Z]/.test(password)) return false;
    if (!/[a-z]/.test(password)) return false;
    if (!/[0-9]/.test(password)) return false;
    return true;
  };

  // Handle registration
  const handleRegister = async () => {
    // Validation
    if (!firstName || !lastName) {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }

    if (!email || !isValidEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    if (!isValidPassword(password)) {
      Alert.alert(
        'Weak Password',
        'Password must be at least 8 characters with uppercase, lowercase, and a number'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // Call registration API
      const response = await axios.post('http://localhost:8000/api/auth/register', {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.toLowerCase().trim(),
        password: password,
        role: role,
      });

      // Registration successful
      Alert.alert(
        'Registration Successful',
        'Your account has been created. Please login to continue.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login'),
          },
        ]
      );
      
    } catch (error) {
      // Handle errors
      console.error('Registration error:', error);
      
      if (error.response) {
        const message = error.response.data?.message || 'Registration failed';
        Alert.alert('Registration Failed', message);
      } else if (error.request) {
        Alert.alert('Network Error', 'Please check your internet connection');
      } else {
        Alert.alert('Error', 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Role Selector Component
  const RoleButton = ({ roleValue, title, description }) => {
    const isSelected = role === roleValue;
    
    return (
      <TouchableOpacity
        style={[styles.roleButton, isSelected && styles.roleButtonSelected]}
        onPress={() => setRole(roleValue)}
      >
        <Text style={[styles.roleTitle, isSelected && styles.roleTextSelected]}>
          {title}
        </Text>
        <Text style={[styles.roleDesc, isSelected && styles.roleDescSelected]}>
          {description}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            {/* Header */}
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join our community today</Text>

            {/* First Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>First Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your first name"
                value={firstName}
                onChangeText={setFirstName}
                editable={!loading}
              />
            </View>

            {/* Last Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Last Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your last name"
                value={lastName}
                onChangeText={setLastName}
                editable={!loading}
              />
            </View>

            {/* Email */}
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

            {/* Role Selector */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>I want to</Text>
              <View style={styles.roleContainer}>
                <RoleButton
                  roleValue="poster"
                  title="Poster"
                  description="Need tasks done"
                />
                <RoleButton
                  roleValue="tasker"
                  title="Tasker"
                  description="Complete tasks"
                />
                <RoleButton
                  roleValue="both"
                  title="Both"
                  description="Post & complete"
                />
              </View>
            </View>

            {/* Password */}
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

            {/* Confirm Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={[styles.registerButton, loading && styles.buttonDisabled]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.registerButtonText}>Register</Text>
              )}
            </TouchableOpacity>

            {/* Login Link */}
            <TouchableOpacity
              style={styles.loginLink}
              onPress={() => navigation.navigate('Login')}
              disabled={loading}
            >
              <Text style={styles.loginLinkText}>
                Already have an account? <Text style={styles.loginLinkBold}>Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 24,
    paddingTop: 40,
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
    marginBottom: 24,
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
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  roleButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  roleButtonSelected: {
    borderColor: '#0ea5e9',
    backgroundColor: '#f0f9ff',
  },
  roleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  roleTextSelected: {
    color: '#0ea5e9',
  },
  roleDesc: {
    fontSize: 11,
    color: '#6b7280',
    textAlign: 'center',
  },
  roleDescSelected: {
    color: '#0284c7',
  },
  registerButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  registerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  loginLink: {
    marginTop: 16,
    alignItems: 'center',
  },
  loginLinkText: {
    fontSize: 14,
    color: '#6b7280',
  },
  loginLinkBold: {
    color: '#0ea5e9',
    fontWeight: '600',
  },
});

export default RegisterScreen;

/**
 * USAGE NOTES:
 * 
 * 1. This is a simplified version for reference only
 * 2. The actual implementation (src/screens/auth/RegisterScreen.tsx) includes:
 *    - TypeScript for type safety
 *    - Reusable components (Input, RolePicker)
 *    - Better error handling
 *    - Phone field support
 *    - Integration with Redux
 * 
 * 3. API Endpoint:
 *    POST http://localhost:8000/api/auth/register
 *    
 * 4. Request Body:
 *    {
 *      "firstName": "John",
 *      "lastName": "Doe",
 *      "email": "john@example.com",
 *      "password": "SecurePass123!",
 *      "role": "poster"  // or "tasker" or "both"
 *    }
 * 
 * 5. Expected Response:
 *    {
 *      "user": { id, email, firstName, lastName, role },
 *      "accessToken": "jwt_token",
 *      "refreshToken": "refresh_token"
 *    }
 * 
 * 6. On Success:
 *    - Shows success alert
 *    - Redirects to Login screen
 *    - User can login with new credentials
 */

