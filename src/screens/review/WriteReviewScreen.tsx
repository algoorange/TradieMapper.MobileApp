import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '@/types';
import { reviewService } from '@/services/api';

type WriteReviewRouteProp = RouteProp<RootStackParamList, 'WriteReview'>;

const WriteReviewScreen: React.FC = () => {
  const route = useRoute<WriteReviewRouteProp>();
  const navigation = useNavigation();

  const { taskId, revieweeId, taskerName } = route.params || {};

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStarPress = (selectedRating: number) => {
    setRating(selectedRating);
  };

  const handleSubmit = async () => {
    if (rating === 0) {
      Alert.alert('Rating Required', 'Please select a star rating');
      return;
    }

    if (!comment.trim()) {
      Alert.alert('Comment Required', 'Please write a comment about your experience');
      return;
    }

    setIsSubmitting(true);

    try {
      await reviewService.createReview({
        taskId,
        revieweeId,
        rating,
        comment: comment.trim(),
      });

      Alert.alert(
        'Success',
        'Your review has been submitted!',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error: any) {
      console.error('Failed to submit review:', error);
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Failed to submit review. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          {/* Header */}
          <View className="px-5 py-4 bg-white border-b border-gray-200">
            <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4">
              <Ionicons name="arrow-back" size={24} color="#1f2937" />
            </TouchableOpacity>
            <Text className="text-gray-900 text-2xl font-bold mb-1">
              Write a Review
            </Text>
            {taskerName && (
              <Text className="text-gray-600 text-base">
                How was your experience with {taskerName}?
              </Text>
            )}
          </View>

          <View className="px-5 py-6">
            {/* Rating Section */}
            <View className="bg-white rounded-2xl p-6 mb-4 border border-gray-200">
              <Text className="text-gray-900 text-lg font-semibold mb-4 text-center">
                Rate your experience
              </Text>
              
              <View className="flex-row justify-center items-center gap-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    onPress={() => handleStarPress(star)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={star <= rating ? 'star' : 'star-outline'}
                      size={40}
                      color={star <= rating ? '#fbbf24' : '#d1d5db'}
                    />
                  </TouchableOpacity>
                ))}
              </View>

              {rating > 0 && (
                <Text className="text-center text-gray-600 text-sm mt-3">
                  {rating === 1 && 'Poor'}
                  {rating === 2 && 'Fair'}
                  {rating === 3 && 'Good'}
                  {rating === 4 && 'Very Good'}
                  {rating === 5 && 'Excellent'}
                </Text>
              )}
            </View>

            {/* Comment Section */}
            <View className="bg-white rounded-2xl p-6 mb-6 border border-gray-200">
              <Text className="text-gray-900 text-lg font-semibold mb-3">
                Your Review
              </Text>
              
              <TextInput
                style={styles.textArea}
                placeholder="Share your experience with others..."
                value={comment}
                onChangeText={setComment}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
                placeholderTextColor="#9ca3af"
              />

              <Text className="text-gray-400 text-xs mt-2">
                {comment.length} / 500 characters
              </Text>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              className={`rounded-xl py-4 items-center ${
                isSubmitting ? 'bg-gray-400' : 'bg-sky-500'
              }`}
              onPress={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <>
                  <Text className="text-white text-base font-semibold">
                    Submit Review
                  </Text>
                </>
              )}
            </TouchableOpacity>

            {/* Cancel Button */}
            <TouchableOpacity
              className="bg-white border border-gray-300 rounded-xl py-4 items-center mt-3"
              onPress={() => navigation.goBack()}
              disabled={isSubmitting}
            >
              <Text className="text-gray-600 text-base font-semibold">
                Cancel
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
    backgroundColor: '#f9fafb',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  textArea: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1f2937',
    height: 150,
  },
});

export default WriteReviewScreen;

