import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { formatDate } from '@/utils/formatters';
import { RootStackParamList } from '@/types';
import { useAuthContext } from '@/context/AuthContext';
import { reviewService } from '@/services/api';

type ReviewsRouteProp = RouteProp<RootStackParamList, 'Reviews'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Review {
  id: string;
  taskId: string;
  reviewerId: string;
  reviewer: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  revieweeId: string;
  rating: number;
  comment: string;
  createdAt: string;
  task?: {
    id: string;
    title: string;
  };
}

const ReviewsScreen: React.FC = () => {
  const route = useRoute<ReviewsRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuthContext();

  const userId = route.params?.userId || user?.id;

  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    if (userId) {
      loadReviews();
    }
  }, [userId]);

  const loadReviews = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch reviews from API
      const response = await reviewService.getReviews({ user_id: userId });

      const reviewsData = response.reviews || [];
      setReviews(reviewsData);

      // Use average rating from API response or calculate it
      if (response.averageRating !== undefined) {
        setAverageRating(response.averageRating);
      } else if (reviewsData.length > 0) {
        const sum = reviewsData.reduce((acc: number, review: Review) => acc + review.rating, 0);
        const avg = sum / reviewsData.length;
        setAverageRating(avg);
      }
    } catch (err: any) {
      console.error('Failed to load reviews:', err);
      setError(err.response?.data?.message || 'Failed to load reviews');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadReviews();
    setRefreshing(false);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i < Math.floor(rating) ? 'star' : 'star-outline'}
          size={16}
          color="#fbbf24"
        />
      );
    }
    return stars;
  };

  const renderReviewCard = ({ item }: { item: Review }) => (
    <View className="bg-white rounded-2xl p-4 mb-3 border border-gray-200">
      {/* Reviewer Info */}
      <View className="flex-row items-start mb-3">
        {/* Avatar */}
        <View className="mr-3">
          {item.reviewer.avatar ? (
            <Image
              source={{ uri: item.reviewer.avatar }}
              style={styles.avatar}
            />
          ) : (
            <View className="w-12 h-12 bg-sky-100 rounded-full items-center justify-center">
              <Text className="text-sky-500 text-lg font-semibold">
                {item.reviewer.firstName.charAt(0)}
                {item.reviewer.lastName.charAt(0)}
              </Text>
            </View>
          )}
        </View>

        {/* Name, Rating, and Date */}
        <View className="flex-1">
          <Text className="text-gray-900 text-base font-semibold mb-1">
            {item.reviewer.firstName} {item.reviewer.lastName}
          </Text>
          
          {/* Rating Stars */}
          <View className="flex-row items-center mb-1">
            {renderStars(item.rating)}
            <Text className="text-gray-600 text-sm ml-2">
              {item.rating.toFixed(1)}
            </Text>
          </View>

          {/* Date */}
          <Text className="text-gray-400 text-xs">
            {formatDate(item.createdAt)}
          </Text>
        </View>
      </View>

      {/* Task Info (if available) */}
      {item.task && (
        <View className="bg-gray-50 rounded-lg px-3 py-2 mb-3">
          <Text className="text-gray-600 text-xs mb-1">Task:</Text>
          <Text className="text-gray-900 text-sm font-medium">
            {item.task.title}
          </Text>
        </View>
      )}

      {/* Comment */}
      {item.comment && (
        <Text className="text-gray-700 text-base leading-6">
          {item.comment}
        </Text>
      )}
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="star-outline" size={64} color="#d1d5db" />
      <Text style={styles.emptyTitle}>No Reviews Yet</Text>
      <Text style={styles.emptySubtitle}>
        Reviews will appear here once tasks are completed
      </Text>
    </View>
  );

  const renderError = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
      <Text style={styles.errorTitle}>Failed to Load Reviews</Text>
      <Text style={styles.errorSubtitle}>{error}</Text>
      <TouchableOpacity style={styles.retryButton} onPress={loadReviews}>
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0ea5e9" />
          <Text style={styles.loadingText}>Loading reviews...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Stats */}
      <View className="bg-white px-5 py-4 border-b border-gray-200">
        <Text className="text-gray-900 text-2xl font-bold mb-2">
          Reviews
        </Text>
        
        {reviews.length > 0 && (
          <View className="flex-row items-center">
            <View className="flex-row items-center mr-4">
              {renderStars(averageRating)}
            </View>
            <Text className="text-gray-600 text-base">
              {averageRating.toFixed(1)} average • {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
            </Text>
          </View>
        )}
      </View>

      {/* Reviews List */}
      {error ? (
        renderError()
      ) : (
        <FlatList
          data={reviews}
          keyExtractor={(item) => item.id}
          renderItem={renderReviewCard}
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
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  emptyContainer: {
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
    paddingHorizontal: 40,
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
    paddingHorizontal: 40,
    marginBottom: 20,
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

export default ReviewsScreen;

