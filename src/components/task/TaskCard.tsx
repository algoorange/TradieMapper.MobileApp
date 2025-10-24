import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Task } from '@/types';
import { formatCurrency, formatDistance, calculateDistance } from '@/utils/formatters';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  userLocation?: {
    latitude: number;
    longitude: number;
  } | null;
  showMap?: boolean;
}

/**
 * TaskCard Component - Airtasker Style
 * 
 * Beautiful card component using Tailwind/NativeWind classes
 * Features: white rounded cards, shadows, clean modern design
 */
const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onPress, 
  userLocation,
  showMap = false 
}) => {
  // Calculate distance if user location is available
  const distance = userLocation && task.location
    ? calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        task.location.latitude,
        task.location.longitude
      )
    : null;

  return (
    <TouchableOpacity
      className="bg-white rounded-2xl p-4 mb-3 border border-gray-200 shadow-sm active:opacity-70"
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header - Category & Status */}
      <View className="flex-row items-center justify-between mb-3">
        {/* Category Badge */}
        <View className="bg-sky-50 px-3 py-1.5 rounded-full flex-row items-center gap-1">
          <Ionicons name="hammer-outline" size={14} color="#0ea5e9" />
          <Text className="text-sky-500 text-xs font-semibold">
            {task.category}
          </Text>
        </View>

        {/* Status Badge */}
        {task.status && (
          <View className={`px-2.5 py-1 rounded-lg ${
            task.status === 'open' ? 'bg-green-50' :
            task.status === 'assigned' ? 'bg-amber-50' :
            task.status === 'in_progress' ? 'bg-blue-50' :
            'bg-gray-50'
          }`}>
            <Text className={`text-xs font-semibold capitalize ${
              task.status === 'open' ? 'text-green-600' :
              task.status === 'assigned' ? 'text-amber-600' :
              task.status === 'in_progress' ? 'text-blue-600' :
              'text-gray-600'
            }`}>
              {task.status.replace('_', ' ')}
            </Text>
          </View>
        )}
      </View>

      {/* Title */}
      <Text
        className="text-gray-900 text-lg font-bold mb-2 leading-6"
        numberOfLines={2}
      >
        {task.title}
      </Text>

      {/* Description */}
      {task.description && (
        <Text
          className="text-gray-600 text-sm mb-3 leading-5"
          numberOfLines={2}
        >
          {task.description}
        </Text>
      )}

      {/* Info Row - Budget, Distance, Bids */}
      <View className="flex-row items-center mb-2 gap-4">
        {/* Budget */}
        <View className="flex-row items-center gap-1">
          <Ionicons name="cash-outline" size={16} color="#6b7280" />
          <Text className="text-gray-700 text-sm font-semibold">
            {formatCurrency(task.budget)}
            {task.budgetType === 'hourly' && '/hr'}
          </Text>
        </View>

        {/* Distance */}
        {distance !== null && (
          <View className="flex-row items-center gap-1">
            <Ionicons name="location-outline" size={16} color="#6b7280" />
            <Text className="text-gray-600 text-sm">
              {formatDistance(distance)}
            </Text>
          </View>
        )}

        {/* Bid Count */}
        {task.bidCount !== undefined && task.bidCount > 0 && (
          <View className="flex-row items-center gap-1">
            <Ionicons name="people-outline" size={16} color="#6b7280" />
            <Text className="text-gray-600 text-sm">
              {task.bidCount} {task.bidCount === 1 ? 'bid' : 'bids'}
            </Text>
          </View>
        )}
      </View>

      {/* Location */}
      {task.location?.city && (
        <View className="flex-row items-center mb-3 gap-1">
          <Ionicons name="pin" size={14} color="#9ca3af" />
          <Text className="text-gray-400 text-xs" numberOfLines={1}>
            {task.location.city}
            {task.location.state && `, ${task.location.state}`}
          </Text>
        </View>
      )}

      {/* Mini Map Preview (Optional) */}
      {showMap && task.location && (
        <View style={styles.mapContainer}>
          <MapView
            style={styles.miniMap}
            provider={PROVIDER_GOOGLE}
            initialRegion={{
              latitude: task.location.latitude,
              longitude: task.location.longitude,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
            scrollEnabled={false}
            zoomEnabled={false}
            pitchEnabled={false}
            rotateEnabled={false}
          >
            <Marker
              coordinate={{
                latitude: task.location.latitude,
                longitude: task.location.longitude,
              }}
            />
          </MapView>
        </View>
      )}

      {/* View Details Button */}
      <View className="border-t border-gray-100 pt-3 mt-1">
        <View className="flex-row items-center justify-center gap-2">
          <Text className="text-sky-500 text-sm font-semibold">
            View Details
          </Text>
          <Ionicons name="arrow-forward" size={16} color="#0ea5e9" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  mapContainer: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  miniMap: {
    width: '100%',
    height: '100%',
  },
});

export default TaskCard;
