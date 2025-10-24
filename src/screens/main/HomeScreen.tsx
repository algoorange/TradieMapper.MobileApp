import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuthContext } from '@/context/AuthContext';
import { taskService } from '@/services/api';
import { formatCurrency } from '@/utils/formatters';
import { RootStackParamList, Task } from '@/types';
import TaskCard from '@/components/task/TaskCard';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface DashboardStats {
  postedTasks: number;
  assignedTasks: number;
  completedTasks: number;
  totalEarned: number;
}

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuthContext();

  const [stats, setStats] = useState<DashboardStats>({
    postedTasks: 0,
    assignedTasks: 0,
    completedTasks: 0,
    totalEarned: 0,
  });
  const [recentTasks, setRecentTasks] = useState<Task[]>([]);
  const [nearbyTasks, setNearbyTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setIsLoading(true);

      // Load dashboard data
      const [myTasks, tasks] = await Promise.all([
        taskService.getMyTasks(),
        taskService.getTasks(1, 5), // Get first 5 tasks
      ]);

      // Calculate stats
      const posted = myTasks.filter((t: Task) => t.posterId === user?.id).length;
      const assigned = myTasks.filter((t: Task) => t.taskerId === user?.id && t.status !== 'completed').length;
      const completed = myTasks.filter((t: Task) => t.taskerId === user?.id && t.status === 'completed').length;
      const earned = myTasks
        .filter((t: Task) => t.taskerId === user?.id && t.status === 'completed')
        .reduce((sum: number, t: Task) => sum + t.budget, 0);

      setStats({
        postedTasks: posted,
        assignedTasks: assigned,
        completedTasks: completed,
        totalEarned: earned,
      });

      setRecentTasks(myTasks.slice(0, 3));
      setNearbyTasks((tasks.data || tasks || []).slice(0, 3));
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboard();
    setRefreshing(false);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0ea5e9" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#0ea5e9" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>
              {user?.firstName} {user?.lastName}!
            </Text>
          </View>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => navigation.navigate('Profile' as any)}
          >
            <Ionicons name="person-circle-outline" size={32} color="#0ea5e9" />
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: '#eff6ff' }]}>
              <Ionicons name="document-text" size={24} color="#0ea5e9" />
              <Text style={styles.statValue}>{stats.postedTasks}</Text>
              <Text style={styles.statLabel}>Posted</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: '#fef3c7' }]}>
              <Ionicons name="hammer" size={24} color="#f59e0b" />
              <Text style={styles.statValue}>{stats.assignedTasks}</Text>
              <Text style={styles.statLabel}>In Progress</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: '#d1fae5' }]}>
              <Ionicons name="checkmark-circle" size={24} color="#10b981" />
              <Text style={styles.statValue}>{stats.completedTasks}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: '#f3e8ff' }]}>
              <Ionicons name="cash" size={24} color="#8b5cf6" />
              <Text style={styles.statValue}>{formatCurrency(stats.totalEarned)}</Text>
              <Text style={styles.statLabel}>Total Earned</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('CreateTask')}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="add-circle" size={28} color="#0ea5e9" />
              </View>
              <Text style={styles.actionText}>Post Task</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Main', { screen: 'Browse' } as any)}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="search" size={28} color="#10b981" />
              </View>
              <Text style={styles.actionText}>Browse Tasks</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Main', { screen: 'MyTasks' } as any)}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="list" size={28} color="#f59e0b" />
              </View>
              <Text style={styles.actionText}>My Tasks</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Main', { screen: 'Messages' } as any)}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="chatbubbles" size={28} color="#8b5cf6" />
              </View>
              <Text style={styles.actionText}>Messages</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Tasks */}
        {recentTasks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Tasks</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'MyTasks' } as any)}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {recentTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onPress={() => navigation.navigate('TaskDetail', { taskId: task.id })}
                userLocation={null}
              />
            ))}
          </View>
        )}

        {/* Nearby Tasks */}
        {nearbyTasks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Available Tasks Nearby</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Browse' } as any)}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {nearbyTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onPress={() => navigation.navigate('TaskDetail', { taskId: task.id })}
                userLocation={null}
              />
            ))}
          </View>
        )}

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  greeting: {
    fontSize: 14,
    color: '#6b7280',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginTop: 2,
  },
  notificationButton: {
    padding: 4,
  },
  statsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0ea5e9',
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  actionIconContainer: {
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
});

export default HomeScreen;
