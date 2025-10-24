import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TaskCardProps {
  title: string;
  budget: number;
  category: string;
  location?: string;
  onPress: () => void;
  distance?: number | null;
  bidCount?: number;
}

/**
 * TaskCard Component - Airtasker Style
 * 
 * A beautiful card component styled like Airtasker using Tailwind/NativeWind
 * Features: white rounded cards, shadows, clean typography
 */
const TaskCard: React.FC<TaskCardProps> = ({
  title,
  budget,
  category,
  location,
  onPress,
  distance,
  bidCount,
}) => {
  return (
    <TouchableOpacity
      className="bg-white rounded-2xl p-4 mb-3 border border-gray-200 shadow-sm active:shadow-md"
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header - Category Badge */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="bg-sky-50 px-3 py-1.5 rounded-full flex-row items-center">
          <Ionicons name="hammer-outline" size={14} color="#0ea5e9" />
          <Text className="text-sky-500 text-xs font-semibold ml-1.5">
            {category}
          </Text>
        </View>
      </View>

      {/* Title */}
      <Text
        className="text-gray-900 text-lg font-bold mb-2 leading-6"
        numberOfLines={2}
      >
        {title}
      </Text>

      {/* Info Row - Budget, Distance, Bids */}
      <View className="flex-row items-center mb-2 gap-4">
        {/* Budget */}
        <View className="flex-row items-center">
          <Ionicons name="cash-outline" size={16} color="#6b7280" />
          <Text className="text-gray-700 text-sm font-semibold ml-1">
            ${budget}
          </Text>
        </View>

        {/* Distance */}
        {distance !== null && distance !== undefined && (
          <View className="flex-row items-center">
            <Ionicons name="location-outline" size={16} color="#6b7280" />
            <Text className="text-gray-600 text-sm ml-1">
              {distance < 1 
                ? `${Math.round(distance * 1000)}m` 
                : `${distance.toFixed(1)}km`} away
            </Text>
          </View>
        )}

        {/* Bid Count */}
        {bidCount !== undefined && bidCount > 0 && (
          <View className="flex-row items-center">
            <Ionicons name="people-outline" size={16} color="#6b7280" />
            <Text className="text-gray-600 text-sm ml-1">
              {bidCount} {bidCount === 1 ? 'bid' : 'bids'}
            </Text>
          </View>
        )}
      </View>

      {/* Location */}
      {location && (
        <View className="flex-row items-center mb-3">
          <Ionicons name="pin" size={14} color="#9ca3af" />
          <Text className="text-gray-400 text-xs ml-1" numberOfLines={1}>
            {location}
          </Text>
        </View>
      )}

      {/* View Details Button */}
      <View className="border-t border-gray-100 pt-3 mt-1">
        <View className="flex-row items-center justify-center">
          <Text className="text-sky-500 text-sm font-semibold">
            View Details
          </Text>
          <Ionicons name="arrow-forward" size={16} color="#0ea5e9" className="ml-2" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default TaskCard;

