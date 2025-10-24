import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useNotification } from '@/context/NotificationContext';
import { useAuthContext } from '@/context/AuthContext';

const NotificationSettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { pushToken, isNotificationsEnabled, sendTestNotification } = useNotification();
  const { user } = useAuthContext();

  const [preferences, setPreferences] = useState({
    newOffers: true,
    newMessages: true,
    taskUpdates: true,
    bidUpdates: true,
  });

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    // TODO: Save to backend using userService.updateNotificationPreferences
  };

  const handleTestNotification = async (type: 'offer' | 'message' | 'task') => {
    try {
      await sendTestNotification(type);
      Alert.alert('Test Sent!', 'Check your notification in 1 second');
    } catch (error) {
      Alert.alert('Error', 'Failed to send test notification');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notification Settings</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <Ionicons
              name={isNotificationsEnabled ? 'notifications' : 'notifications-off'}
              size={24}
              color={isNotificationsEnabled ? '#10b981' : '#ef4444'}
            />
            <View style={styles.statusTextContainer}>
              <Text style={styles.statusTitle}>
                {isNotificationsEnabled ? 'Notifications Enabled' : 'Notifications Disabled'}
              </Text>
              {pushToken && (
                <Text style={styles.statusSubtitle} numberOfLines={1}>
                  Token: {pushToken.substring(0, 20)}...
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Preferences</Text>

          <View style={styles.preferenceCard}>
            <View style={styles.preferenceRow}>
              <View style={styles.preferenceInfo}>
                <Ionicons name="pricetag" size={20} color="#10b981" />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>New Offers</Text>
                  <Text style={styles.preferenceSubtitle}>
                    Get notified when someone makes an offer on your task
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.newOffers}
                onValueChange={() => handleToggle('newOffers')}
                trackColor={{ false: '#d1d5db', true: '#86efac' }}
                thumbColor={preferences.newOffers ? '#10b981' : '#f3f4f6'}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.preferenceRow}>
              <View style={styles.preferenceInfo}>
                <Ionicons name="chatbubble" size={20} color="#0ea5e9" />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>New Messages</Text>
                  <Text style={styles.preferenceSubtitle}>
                    Get notified when you receive a new message
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.newMessages}
                onValueChange={() => handleToggle('newMessages')}
                trackColor={{ false: '#d1d5db', true: '#7dd3fc' }}
                thumbColor={preferences.newMessages ? '#0ea5e9' : '#f3f4f6'}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.preferenceRow}>
              <View style={styles.preferenceInfo}>
                <Ionicons name="checkmark-circle" size={20} color="#f59e0b" />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Task Updates</Text>
                  <Text style={styles.preferenceSubtitle}>
                    Get notified when your task is accepted or completed
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.taskUpdates}
                onValueChange={() => handleToggle('taskUpdates')}
                trackColor={{ false: '#d1d5db', true: '#fcd34d' }}
                thumbColor={preferences.taskUpdates ? '#f59e0b' : '#f3f4f6'}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.preferenceRow}>
              <View style={styles.preferenceInfo}>
                <Ionicons name="hammer" size={20} color="#8b5cf6" />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Bid Updates</Text>
                  <Text style={styles.preferenceSubtitle}>
                    Get notified when your bid is accepted or rejected
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.bidUpdates}
                onValueChange={() => handleToggle('bidUpdates')}
                trackColor={{ false: '#d1d5db', true: '#c4b5fd' }}
                thumbColor={preferences.bidUpdates ? '#8b5cf6' : '#f3f4f6'}
              />
            </View>
          </View>
        </View>

        {/* Test Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test Notifications</Text>

          <TouchableOpacity
            style={styles.testButton}
            onPress={() => handleTestNotification('offer')}
          >
            <Ionicons name="pricetag" size={20} color="#10b981" />
            <Text style={styles.testButtonText}>Test New Offer</Text>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.testButton}
            onPress={() => handleTestNotification('message')}
          >
            <Ionicons name="chatbubble" size={20} color="#0ea5e9" />
            <Text style={styles.testButtonText}>Test New Message</Text>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.testButton}
            onPress={() => handleTestNotification('task')}
          >
            <Ionicons name="checkmark-circle" size={20} color="#f59e0b" />
            <Text style={styles.testButtonText}>Test Task Update</Text>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={20} color="#6b7280" />
          <Text style={styles.infoText}>
            Notifications help you stay updated on your tasks, offers, and messages. You can manage
            your preferences above.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  statusCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  statusSubtitle: {
    fontSize: 12,
    color: '#6b7280',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  preferenceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  preferenceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  preferenceText: {
    marginLeft: 12,
    flex: 1,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 4,
  },
  preferenceSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginHorizontal: 16,
  },
  testButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  testButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginLeft: 12,
    flex: 1,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  infoText: {
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
    marginLeft: 12,
    flex: 1,
  },
});

export default NotificationSettingsScreen;

