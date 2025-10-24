import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { taskService } from '@/services/api';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { Task } from '@/types';
import { RootStackParamList } from '@/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type TabType = 'posted' | 'assigned';

const MyTasksScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const [activeTab, setActiveTab] = useState<TabType>('posted');
  const [postedTasks, setPostedTasks] = useState<Task[]>([]);
  const [assignedTasks, setAssignedTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load tasks when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch both posted and assigned tasks
      const [posted, assigned] = await Promise.all([
        taskService.getMyPostedTasks(),
        taskService.getMyAssignedTasks(),
      ]);

      setPostedTasks(posted || []);
      setAssignedTasks(assigned || []);
    } catch (err: any) {
      console.error('Failed to load tasks:', err);
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  };

  const handleTaskPress = (taskId: string) => {
    navigation.navigate('TaskDetail', { taskId });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return { bg: 'bg-blue-50', text: 'text-blue-600' };
      case 'assigned':
        return { bg: 'bg-amber-50', text: 'text-amber-600' };
      case 'in_progress':
        return { bg: 'bg-purple-50', text: 'text-purple-600' };
      case 'completed':
        return { bg: 'bg-green-50', text: 'text-green-600' };
      case 'cancelled':
        return { bg: 'bg-red-50', text: 'text-red-600' };
      default:
        return { bg: 'bg-gray-50', text: 'text-gray-600' };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return 'newspaper-outline';
      case 'assigned':
        return 'person-outline';
      case 'in_progress':
        return 'time-outline';
      case 'completed':
        return 'checkmark-circle-outline';
      case 'cancelled':
        return 'close-circle-outline';
      default:
        return 'help-circle-outline';
    }
  };

  const renderTaskCard = ({ item }: { item: Task }) => {
    const statusColors = getStatusColor(item.status);
    const statusIcon = getStatusIcon(item.status);

    return (
      <TouchableOpacity
        style={styles.taskCard}
        onPress={() => handleTaskPress(item.id)}
        activeOpacity={0.7}
      >
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 mr-3">
            <Text style={styles.taskTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.taskCategory}>{item.category}</Text>
          </View>
          <View className={`px-3 py-1.5 rounded-full ${statusColors.bg}`}>
            <View className="flex-row items-center">
              <Ionicons name={statusIcon as any} size={14} color={statusColors.text.replace('text-', '#')} />
              <Text className={`text-xs font-semibold capitalize ml-1 ${statusColors.text}`}>
                {item.status.replace('_', ' ')}
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.taskDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View className="flex-row items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <View className="flex-row items-center">
            <Ionicons name="cash-outline" size={18} color="#10b981" />
            <Text style={styles.budget}>
              {formatCurrency(item.budget)}
              {item.budgetType === 'hourly' && '/hr'}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name="calendar-outline" size={16} color="#6b7280" />
            <Text style={styles.date}>{formatDate(item.createdAt)}</Text>
          </View>
        </View>

        {item.bidCount !== undefined && item.bidCount > 0 && (
          <View className="mt-2 flex-row items-center">
            <Ionicons name="people-outline" size={16} color="#0ea5e9" />
            <Text className="text-sky-600 text-sm font-medium ml-1">
              {item.bidCount} {item.bidCount === 1 ? 'offer' : 'offers'}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => {
    const isPostedTab = activeTab === 'posted';
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name={isPostedTab ? 'document-text-outline' : 'hammer-outline'}
          size={64}
          color="#d1d5db"
        />
        <Text style={styles.emptyTitle}>
          {isPostedTab ? 'No Posted Tasks' : 'No Assigned Tasks'}
        </Text>
        <Text style={styles.emptySubtitle}>
          {isPostedTab
            ? 'Create your first task to get started'
            : 'Browse available tasks and make offers to get started'}
        </Text>
        {isPostedTab && (
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => navigation.navigate('CreateTask')}
          >
            <Ionicons name="add-circle-outline" size={20} color="#ffffff" />
            <Text style={styles.createButtonText}>Create Task</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderError = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
      <Text style={styles.errorTitle}>Failed to Load Tasks</Text>
      <Text style={styles.errorSubtitle}>{error}</Text>
      <TouchableOpacity style={styles.retryButton} onPress={loadTasks}>
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  const currentTasks = activeTab === 'posted' ? postedTasks : assignedTasks;

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0ea5e9" />
          <Text style={styles.loadingText}>Loading your tasks...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tasks</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'posted' && styles.activeTab]}
          onPress={() => setActiveTab('posted')}
        >
          <Ionicons
            name="document-text"
            size={20}
            color={activeTab === 'posted' ? '#0ea5e9' : '#9ca3af'}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'posted' && styles.activeTabText,
            ]}
          >
            Posted ({postedTasks.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'assigned' && styles.activeTab]}
          onPress={() => setActiveTab('assigned')}
        >
          <Ionicons
            name="hammer"
            size={20}
            color={activeTab === 'assigned' ? '#0ea5e9' : '#9ca3af'}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === 'assigned' && styles.activeTabText,
            ]}
          >
            Assigned ({assignedTasks.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      {error ? (
        renderError()
      ) : (
        <FlatList
          data={currentTasks}
          keyExtractor={(item) => item.id}
          renderItem={renderTaskCard}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={renderEmptyState}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#0ea5e9"
            />
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  activeTab: {
    backgroundColor: '#eff6ff',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#9ca3af',
    marginLeft: 8,
  },
  activeTabText: {
    color: '#0ea5e9',
    fontWeight: '600',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  taskCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  taskCategory: {
    fontSize: 13,
    color: '#6b7280',
    textTransform: 'capitalize',
  },
  taskDescription: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  budget: {
    fontSize: 16,
    fontWeight: '700',
    color: '#10b981',
    marginLeft: 6,
  },
  date: {
    fontSize: 13,
    color: '#6b7280',
    marginLeft: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 20,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
    gap: 8,
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ef4444',
    marginTop: 16,
    marginBottom: 8,
  },
  errorSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 40,
  },
  retryButton: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MyTasksScreen;
