import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { taskService } from '@/services/api';
import TaskCard from '@/components/task/TaskCard';
import { RootStackParamList, Task } from '@/types';
import { useAuthContext } from '@/context/AuthContext';
import { calculateDistance } from '@/utils/formatters';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const BrowseScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuthContext();
  
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [locationPermissionDenied, setLocationPermissionDenied] = useState(false);

  // Get user's current location on mount
  useEffect(() => {
    getUserLocation();
  }, []);

  // Fetch tasks on mount and when location becomes available
  useEffect(() => {
    if (!isLoading) {
      loadTasks();
    }
  }, [userLocation]);

  // Initial load
  useEffect(() => {
    loadTasks();
  }, []);

  const getUserLocation = async () => {
    try {
      // Request location permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        console.log('Location permission denied');
        setLocationPermissionDenied(true);
        return;
      }

      // Get current location
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      
      console.log('User location:', location.coords.latitude, location.coords.longitude);
    } catch (err) {
      console.error('Failed to get location:', err);
      setLocationPermissionDenied(true);
    }
  };

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Call API to get tasks
      const response = await taskService.getTasks(1, 20, { status: 'open' });
      let fetchedTasks = response.data || [];

      // Calculate distance for each task and add it to the task object
      if (userLocation) {
        fetchedTasks = fetchedTasks.map(task => ({
          ...task,
          distance: task.location
            ? calculateDistance(
                userLocation.latitude,
                userLocation.longitude,
                task.location.latitude,
                task.location.longitude
              )
            : null,
        }));

        // Sort tasks by distance (closest first)
        fetchedTasks.sort((a, b) => {
          if (a.distance === null) return 1;
          if (b.distance === null) return -1;
          return a.distance - b.distance;
        });
      }

      setTasks(fetchedTasks);
    } catch (err: any) {
      console.error('Failed to fetch tasks:', err);
      setError(err.response?.data?.message || 'Failed to load tasks. Please try again.');
      Alert.alert('Error', 'Failed to load tasks. Please check your connection.');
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

  // Filter tasks based on search query
  const filteredTasks = tasks.filter((task) => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      task.title.toLowerCase().includes(query) ||
      task.description?.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query) ||
      task.location?.city?.toLowerCase().includes(query) ||
      task.location?.address?.toLowerCase().includes(query)
    );
  });

  const renderEmptyState = () => {
    if (isLoading) return null;
    
    return (
      <View style={styles.emptyState}>
        <Ionicons name="search-outline" size={64} color="#d1d5db" />
        <Text style={styles.emptyTitle}>
          {searchQuery ? 'No tasks found' : 'No open tasks'}
        </Text>
        <Text style={styles.emptySubtitle}>
          {searchQuery
            ? 'Try adjusting your search'
            : 'Check back later for new tasks'}
        </Text>
      </View>
    );
  };

  const renderError = () => (
    <View style={styles.errorContainer}>
      <Ionicons name="alert-circle-outline" size={48} color="#ef4444" />
      <Text style={styles.errorText}>{error}</Text>
      <TouchableOpacity style={styles.retryButton} onPress={loadTasks}>
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  // Show loading spinner on initial load
  if (isLoading && tasks.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Browse Tasks</Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0ea5e9" />
          <Text style={styles.loadingText}>Loading tasks...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Browse Tasks</Text>
            <Text style={styles.subtitle}>
              {filteredTasks.length} open {filteredTasks.length === 1 ? 'task' : 'tasks'}
            </Text>
          </View>
          
          {/* Location Status */}
          {userLocation ? (
            <View style={styles.locationBadge}>
              <Ionicons name="location" size={14} color="#10b981" />
              <Text style={styles.locationText}>Nearby</Text>
            </View>
          ) : locationPermissionDenied ? (
            <TouchableOpacity 
              style={styles.locationBadgeDisabled}
              onPress={getUserLocation}
            >
              <Ionicons name="location-outline" size={14} color="#6b7280" />
              <Text style={styles.locationTextDisabled}>Enable</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#9ca3af" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks by title, category, or location..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#9ca3af"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#9ca3af" />
          </TouchableOpacity>
        )}
      </View>

      {/* Error State */}
      {error && renderError()}

      {/* Task List */}
      {!error && (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={() => handleTaskPress(item.id)}
              userLocation={userLocation}
            />
          )}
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d1fae5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
  },
  locationBadgeDisabled: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  locationTextDisabled: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
  },
  loader: {
    marginVertical: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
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
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  errorText: {
    fontSize: 16,
    color: '#ef4444',
    marginTop: 16,
    marginBottom: 20,
    textAlign: 'center',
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

export default BrowseScreen;

