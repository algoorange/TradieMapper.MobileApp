/**
 * SIMPLIFIED BROWSE TASKS SCREEN EXAMPLE
 * 
 * This is a basic version without Redux for reference.
 * The actual implementation uses Redux at:
 * src/screens/main/BrowseScreen.tsx
 * 
 * Shows core functionality: fetch tasks, display list, navigate to detail
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import axios from 'axios';

// Simple TaskCard Component
const TaskCard = ({ task, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {/* Category */}
      <Text style={styles.category}>{task.category}</Text>
      
      {/* Title */}
      <Text style={styles.title}>{task.title}</Text>
      
      {/* Description */}
      <Text style={styles.description} numberOfLines={2}>
        {task.description}
      </Text>
      
      {/* Info Row */}
      <View style={styles.infoRow}>
        {/* Budget */}
        <Text style={styles.budget}>💰 ${task.budget}</Text>
        
        {/* Distance (if calculated) */}
        {task.distance && (
          <Text style={styles.distance}>📍 {task.distance}km away</Text>
        )}
      </View>
      
      {/* View Details Button */}
      <TouchableOpacity style={styles.detailsButton} onPress={onPress}>
        <Text style={styles.detailsText}>View Details →</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

// Main Browse Screen
const BrowseTasksScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      // GET /api/tasks
      const response = await axios.get('http://localhost:8000/api/tasks', {
        params: {
          page: 1,
          pageSize: 20,
          status: 'open'
        }
      });

      // Response format: { items: [...], total, page, pageSize }
      setTasks(response.data.items || response.data);
      
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  // Navigate to Task Detail
  const handleTaskPress = (taskId) => {
    navigation.navigate('TaskDetail', { taskId });
  };

  // Loading state
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchTasks}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Empty state
  if (tasks.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>No open tasks available</Text>
      </View>
    );
  }

  // Task list
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Browse Tasks</Text>
        <Text style={styles.headerSubtitle}>
          {tasks.length} open tasks
        </Text>
      </View>

      {/* Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => handleTaskPress(item.id)}
          />
        )}
        contentContainerStyle={styles.listContainer}
        onRefresh={fetchTasks}
        refreshing={loading}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  listContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0ea5e9',
    backgroundColor: '#f0f9ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  budget: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  distance: {
    fontSize: 14,
    color: '#6b7280',
  },
  detailsButton: {
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 12,
    alignItems: 'center',
  },
  detailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0ea5e9',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
  errorText: {
    fontSize: 16,
    color: '#ef4444',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
});

export default BrowseTasksScreen;

/**
 * USAGE NOTES:
 * 
 * 1. This is a simplified version for reference
 * 
 * 2. The actual implementation includes:
 *    - Redux for state management
 *    - Search functionality
 *    - Better error handling
 *    - Distance calculation
 *    - Pagination support
 *    - TypeScript
 * 
 * 3. API Endpoint:
 *    GET http://localhost:8000/api/tasks?page=1&pageSize=20
 * 
 * 4. Expected Response:
 *    {
 *      items: [
 *        {
 *          id: "task_1",
 *          title: "Fix leaking faucet",
 *          description: "Kitchen faucet is dripping...",
 *          category: "Plumbing",
 *          budget: 150,
 *          budgetType: "fixed",
 *          status: "open",
 *          location: { latitude, longitude, city, state },
 *          bidCount: 3
 *        },
 *        ...
 *      ],
 *      total: 50,
 *      page: 1,
 *      pageSize: 20,
 *      totalPages: 3
 *    }
 * 
 * 5. Navigation:
 *    - Click TaskCard → Navigate to TaskDetail screen
 *    - Pass taskId as parameter
 * 
 * 6. Key Features Shown:
 *    ✅ Fetch tasks from API
 *    ✅ Display in FlatList
 *    ✅ Show title, budget, category, distance
 *    ✅ View Details button
 *    ✅ Navigate to detail screen
 *    ✅ Loading state
 *    ✅ Error handling
 *    ✅ Pull to refresh
 */

