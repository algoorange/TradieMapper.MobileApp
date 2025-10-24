/**
 * SIMPLE STANDALONE EXAMPLE
 * TaskDetailScreen - Minimal Implementation
 * 
 * This is a simplified version showing the core functionality.
 * The full implementation is in src/screens/task/TaskDetailScreen.tsx
 */

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchTaskById } from '@/store/slices/taskSlice';
import { fetchBidsByTask, createBid } from '@/store/slices/bidSlice';

const SimpleTaskDetailScreen = () => {
  const route = useRoute();
  const dispatch = useAppDispatch();
  const { taskId } = route.params;

  // Redux state
  const task = useAppSelector((state) => state.tasks.currentTask);
  const bids = useAppSelector((state) => state.bids.bids);
  const currentUser = useAppSelector((state) => state.auth.user);

  // Local state for offer modal
  const [showModal, setShowModal] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');

  // Fetch data on mount
  useEffect(() => {
    dispatch(fetchTaskById(taskId));
    dispatch(fetchBidsByTask(taskId));
  }, [taskId]);

  // Submit offer
  const handleSubmit = async () => {
    await dispatch(createBid({
      taskId,
      amount: parseFloat(offerAmount),
      message: offerMessage
    }));
    Alert.alert('Success!', 'Offer submitted');
    setShowModal(false);
    dispatch(fetchBidsByTask(taskId)); // Refresh
  };

  if (!task) return <Text>Loading...</Text>;

  const isMyTask = currentUser?.id === task.posterId;

  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView>
        {/* HEADER */}
        <View className="bg-white p-5 border-b border-gray-200">
          <Text className="text-gray-900 text-2xl font-bold mb-2">
            {task.title}
          </Text>
          <Text className="text-green-600 text-xl font-bold">
            ${task.budget}
          </Text>
        </View>

        {/* DESCRIPTION */}
        <View className="bg-white mt-3 p-5 border-b border-gray-200">
          <Text className="text-gray-900 font-semibold mb-2">Description</Text>
          <Text className="text-gray-700">{task.description}</Text>
        </View>

        {/* MAP */}
        {task.location && (
          <View className="bg-white mt-3 p-5 border-b border-gray-200">
            <Text className="text-gray-900 font-semibold mb-3">Location</Text>
            <View className="h-48 rounded-xl overflow-hidden">
              <MapView
                style={{ width: '100%', height: 192 }}
                initialRegion={{
                  latitude: task.location.latitude,
                  longitude: task.location.longitude,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                }}
              >
                <Marker
                  coordinate={{
                    latitude: task.location.latitude,
                    longitude: task.location.longitude,
                  }}
                  title={task.title}
                />
              </MapView>
            </View>
          </View>
        )}

        {/* OFFERS */}
        <View className="bg-white mt-3 p-5 border-b border-gray-200">
          <Text className="text-gray-900 font-semibold mb-4">
            Offers ({bids.length})
          </Text>
          {bids.map((bid) => (
            <View key={bid.id} className="border border-gray-200 rounded-xl p-4 mb-3">
              <View className="flex-row justify-between mb-2">
                <Text className="font-semibold">
                  {bid.tasker?.firstName} {bid.tasker?.lastName}
                </Text>
                <Text className="text-green-600 text-lg font-bold">
                  ${bid.amount}
                </Text>
              </View>
              <Text className="text-gray-700">{bid.message}</Text>
            </View>
          ))}
        </View>

        <View className="h-24" />
      </ScrollView>

      {/* MAKE OFFER BUTTON */}
      {!isMyTask && task.status === 'open' && (
        <View className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t">
          <TouchableOpacity
            className="bg-sky-500 rounded-xl py-4 items-center"
            onPress={() => setShowModal(true)}
          >
            <Text className="text-white font-semibold">Make an Offer</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* OFFER MODAL */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6">
            {/* Header */}
            <View className="flex-row justify-between mb-6">
              <Text className="text-xl font-bold">Make an Offer</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Ionicons name="close" size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>

            {/* Amount */}
            <Text className="font-semibold mb-2">Your Offer Amount</Text>
            <View className="flex-row border border-gray-300 rounded-xl px-4 py-3 mb-4">
              <Text className="text-lg mr-2">$</Text>
              <TextInput
                className="flex-1 text-lg"
                placeholder="0"
                value={offerAmount}
                onChangeText={setOfferAmount}
                keyboardType="decimal-pad"
              />
            </View>

            {/* Message */}
            <Text className="font-semibold mb-2">Message</Text>
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3 mb-6 h-24"
              placeholder="Tell them why you're the best choice..."
              value={offerMessage}
              onChangeText={setOfferMessage}
              multiline
            />

            {/* Submit */}
            <TouchableOpacity
              className="bg-sky-500 rounded-xl py-4 items-center"
              onPress={handleSubmit}
            >
              <Text className="text-white font-semibold">Submit Offer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SimpleTaskDetailScreen;

/**
 * KEY FEATURES:
 * 
 * 1. Fetch Task Details
 *    dispatch(fetchTaskById(taskId))
 *    → GET /api/tasks/{id}
 * 
 * 2. Fetch Bids
 *    dispatch(fetchBidsByTask(taskId))
 *    → GET /api/tasks/{id}/bids
 * 
 * 3. Display All Info
 *    - Title, description, budget
 *    - Location map with marker
 *    - List of offers/bids
 * 
 * 4. Make Offer
 *    - Modal with form
 *    - Amount and message inputs
 *    - Submit: POST /api/bids
 * 
 * 5. Conditional Button
 *    - Only show if not task poster
 *    - Only show if status is 'open'
 * 
 * USAGE:
 * 
 * // From BrowseScreen
 * <TaskCard
 *   task={task}
 *   onPress={() => navigation.navigate('TaskDetail', { taskId: task.id })}
 * />
 * 
 * FLOW:
 * 
 * BrowseScreen → Click TaskCard
 *     ↓
 * Navigate to TaskDetail
 *     ↓
 * Fetch task + bids
 *     ↓
 * Display all information
 *     ↓
 * User clicks "Make Offer"
 *     ↓
 * Modal opens
 *     ↓
 * User submits offer
 *     ↓
 * POST /api/bids
 *     ↓
 * Refresh bids list
 *     ↓
 * New offer appears!
 */

