/**
 * TaskCard Component - Usage Examples
 * 
 * Various ways to use the TaskCard component in your app
 */

import React from 'react';
import { View, FlatList } from 'react-native';
import TaskCard from '@/components/task/TaskCard';

// ============================================
// EXAMPLE 1: Basic Usage
// ============================================

export const BasicExample = () => {
  const task = {
    id: '1',
    title: 'Fix Leaking Kitchen Faucet',
    description: 'The faucet has been dripping for a week',
    category: 'Plumbing',
    budget: 150,
    budgetType: 'fixed',
    status: 'open',
    location: {
      latitude: 40.7128,
      longitude: -74.0060,
      city: 'New York',
      state: 'NY',
    },
    bidCount: 3,
  };

  const userLocation = {
    latitude: 40.7589,
    longitude: -73.9851,
  };

  return (
    <TaskCard
      task={task}
      onPress={() => console.log('Task clicked!')}
      userLocation={userLocation}
    />
  );
};

// ============================================
// EXAMPLE 2: In a List (Most Common)
// ============================================

export const ListExample = ({ tasks, navigation }) => {
  const userLocation = {
    latitude: 40.7128,
    longitude: -74.0060,
  };

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskCard
          task={item}
          onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
          userLocation={userLocation}
        />
      )}
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

// ============================================
// EXAMPLE 3: With Redux
// ============================================

export const ReduxExample = () => {
  const dispatch = useAppDispatch();
  const { tasks } = useAppSelector((state) => state.tasks);
  const userLocation = useAppSelector((state) => state.auth.user?.location);
  const navigation = useNavigation();

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskCard
          task={item}
          onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
          userLocation={userLocation}
        />
      )}
    />
  );
};

// ============================================
// EXAMPLE 4: Without User Location
// ============================================

export const NoLocationExample = ({ tasks }) => {
  return (
    <View style={{ padding: 16 }}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onPress={() => console.log('Task:', task.id)}
          userLocation={null}  // No distance will be shown
        />
      ))}
    </View>
  );
};

// ============================================
// EXAMPLE 5: Filtered List (Open Tasks Only)
// ============================================

export const FilteredExample = ({ tasks }) => {
  const openTasks = tasks.filter((task) => task.status === 'open');
  const userLocation = { latitude: 40.7128, longitude: -74.0060 };

  return (
    <FlatList
      data={openTasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskCard
          task={item}
          onPress={() => console.log('Open task:', item.id)}
          userLocation={userLocation}
        />
      )}
    />
  );
};

// ============================================
// EXAMPLE 6: With Pull-to-Refresh
// ============================================

export const RefreshExample = ({ tasks, onRefresh, refreshing }) => {
  const userLocation = { latitude: 40.7128, longitude: -74.0060 };

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskCard
          task={item}
          onPress={() => console.log('Task:', item.id)}
          userLocation={userLocation}
        />
      )}
      onRefresh={onRefresh}
      refreshing={refreshing}
    />
  );
};

// ============================================
// EXAMPLE 7: Horizontal Scroll
// ============================================

export const HorizontalExample = ({ tasks }) => {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={{ width: 300, marginRight: 12 }}>
          <TaskCard
            task={item}
            onPress={() => console.log('Task:', item.id)}
            userLocation={null}
          />
        </View>
      )}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16 }}
    />
  );
};

// ============================================
// EXAMPLE 8: Grid Layout (2 Columns)
// ============================================

export const GridExample = ({ tasks }) => {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={{ flex: 0.5, padding: 8 }}>
          <TaskCard
            task={item}
            onPress={() => console.log('Task:', item.id)}
            userLocation={null}
          />
        </View>
      )}
      numColumns={2}
      contentContainerStyle={{ padding: 8 }}
    />
  );
};

// ============================================
// EXAMPLE 9: With Empty State
// ============================================

export const EmptyStateExample = ({ tasks }) => {
  const renderEmpty = () => (
    <View style={{ padding: 40, alignItems: 'center' }}>
      <Text style={{ fontSize: 18, color: '#9ca3af' }}>
        No tasks available
      </Text>
    </View>
  );

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskCard
          task={item}
          onPress={() => console.log('Task:', item.id)}
          userLocation={null}
        />
      )}
      ListEmptyComponent={renderEmpty}
    />
  );
};

// ============================================
// EXAMPLE 10: Memoized for Performance
// ============================================

const MemoizedTaskCard = React.memo(TaskCard);

export const PerformanceExample = ({ tasks }) => {
  const userLocation = { latitude: 40.7128, longitude: -74.0060 };

  const renderItem = useCallback(({ item }) => (
    <MemoizedTaskCard
      task={item}
      onPress={() => console.log('Task:', item.id)}
      userLocation={userLocation}
    />
  ), [userLocation]);

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={21}
    />
  );
};

// ============================================
// EXAMPLE 11: Simple Props Version
// ============================================

// If you want to use simple props instead of task object
export const SimpleProp Example = () => {
  return (
    <TaskCard
      title="Fix Leaking Faucet"
      budget={150}
      category="Plumbing"
      location="New York, NY"
      onPress={() => console.log('Clicked!')}
    />
  );
};

// ============================================
// EXAMPLE 12: Complete BrowseScreen Integration
// ============================================

export const BrowseScreenExample = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { tasks, isLoading } = useAppSelector((state) => state.tasks);
  const userLocation = useAppSelector((state) => state.auth.user?.location);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks({ page: 1, pageSize: 20 }));
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchTasks({ page: 1, pageSize: 20 }));
    setRefreshing(false);
  };

  if (isLoading && !refreshing) {
    return <ActivityIndicator size="large" color="#0ea5e9" />;
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskCard
          task={item}
          onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
          userLocation={userLocation}
        />
      )}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor="#0ea5e9"
        />
      }
      contentContainerStyle={{ padding: 16 }}
    />
  );
};

