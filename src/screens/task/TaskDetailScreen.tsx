import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchTaskById } from '@/store/slices/taskSlice';
import { fetchBidsByTask } from '@/store/slices/bidSlice';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { RootStackParamList } from '@/types';
import MakeOfferModal from '@/components/bid/MakeOfferModal';

type TaskDetailRouteProp = RouteProp<RootStackParamList, 'TaskDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const TaskDetailScreen: React.FC = () => {
  const route = useRoute<TaskDetailRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  
  const { taskId } = route.params;
  const { currentTask, isLoading } = useAppSelector((state) => state.tasks);
  const { bids, isLoading: bidsLoading } = useAppSelector((state) => state.bids);
  const currentUser = useAppSelector((state) => state.auth.user);

  const [showOfferModal, setShowOfferModal] = useState(false);

  // Fetch task and bids on mount
  useEffect(() => {
    dispatch(fetchTaskById(taskId));
    dispatch(fetchBidsByTask(taskId));
  }, [taskId, dispatch]);

  const handleOfferSuccess = () => {
    // Refresh bids list
    dispatch(fetchBidsByTask(taskId));
  };

  if (isLoading || !currentTask) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-gray-600 mt-4">Loading task details...</Text>
      </View>
    );
  }

  const isMyTask = currentUser?.id === currentTask.posterId;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white p-5 border-b border-gray-200">
          {/* Category & Status */}
          <View className="flex-row items-center justify-between mb-3">
            <View className="bg-sky-50 px-3 py-1.5 rounded-full flex-row items-center gap-1">
              <Ionicons name="hammer-outline" size={14} color="#0ea5e9" />
              <Text className="text-sky-500 text-xs font-semibold">
                {currentTask.category}
              </Text>
            </View>
            {currentTask.status && (
              <View className={`px-3 py-1 rounded-lg ${
                currentTask.status === 'open' ? 'bg-green-50' :
                currentTask.status === 'assigned' ? 'bg-amber-50' :
                'bg-gray-50'
              }`}>
                <Text className={`text-xs font-semibold capitalize ${
                  currentTask.status === 'open' ? 'text-green-600' :
                  currentTask.status === 'assigned' ? 'text-amber-600' :
                  'text-gray-600'
                }`}>
                  {currentTask.status.replace('_', ' ')}
                </Text>
              </View>
            )}
          </View>

          {/* Title */}
          <Text className="text-gray-900 text-2xl font-bold mb-2">
            {currentTask.title}
          </Text>

          {/* Budget */}
          <View className="flex-row items-center gap-2 mb-2">
            <Ionicons name="cash-outline" size={20} color="#16a34a" />
            <Text className="text-green-600 text-xl font-bold">
              {formatCurrency(currentTask.budget)}
              {currentTask.budgetType === 'hourly' && '/hr'}
            </Text>
          </View>

          {/* Posted Date */}
          <Text className="text-gray-500 text-sm">
            Posted {formatDate(currentTask.createdAt)}
          </Text>
        </View>

        {/* Description */}
        <View className="bg-white mt-3 p-5 border-b border-gray-200">
          <Text className="text-gray-900 text-base font-semibold mb-2">
            Description
          </Text>
          <Text className="text-gray-700 text-base leading-6">
            {currentTask.description || 'No description provided.'}
          </Text>
        </View>

        {/* Location Map */}
        {currentTask.location && (
          <View className="bg-white mt-3 p-5 border-b border-gray-200">
            <View className="flex-row items-center mb-3">
              <Ionicons name="location-outline" size={20} color="#6b7280" />
              <Text className="text-gray-900 text-base font-semibold ml-2">
                Location
              </Text>
            </View>
            
            {/* Address */}
            <Text className="text-gray-700 mb-3">
              {currentTask.location.address && `${currentTask.location.address}\n`}
              {currentTask.location.city && currentTask.location.city}
              {currentTask.location.state && `, ${currentTask.location.state}`}
              {currentTask.location.postcode && ` ${currentTask.location.postcode}`}
            </Text>

            {/* Map */}
            <View className="h-64 rounded-xl overflow-hidden border border-gray-200">
              <MapView
                style={styles.map}
                initialRegion={{
                  latitude: currentTask.location.latitude,
                  longitude: currentTask.location.longitude,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                }}
              >
                <Marker
                  coordinate={{
                    latitude: currentTask.location.latitude,
                    longitude: currentTask.location.longitude,
                  }}
                  title={currentTask.title}
                  description={`${formatCurrency(currentTask.budget)} • ${currentTask.location.city || 'Location'}`}
                />
              </MapView>
            </View>
          </View>
        )}

        {/* Offers/Bids Section */}
        <View className="bg-white mt-3 p-5 border-b border-gray-200">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <Ionicons name="people-outline" size={20} color="#6b7280" />
              <Text className="text-gray-900 text-base font-semibold ml-2">
                Offers ({bids.length})
              </Text>
            </View>
          </View>

          {bidsLoading ? (
            <ActivityIndicator size="small" color="#0ea5e9" />
          ) : bids.length === 0 ? (
            <View className="py-8 items-center">
              <Ionicons name="document-outline" size={48} color="#d1d5db" />
              <Text className="text-gray-400 mt-2">No offers yet</Text>
              <Text className="text-gray-400 text-sm">Be the first to make an offer!</Text>
            </View>
          ) : (
            <View className="gap-3">
              {bids.map((bid) => (
                <View
                  key={bid.id}
                  className="border border-gray-200 rounded-xl p-4"
                >
                  <View className="flex-row items-center justify-between mb-2">
                    <View className="flex-row items-center gap-2">
                      <View className="w-10 h-10 bg-sky-100 rounded-full items-center justify-center">
                        <Ionicons name="person" size={20} color="#0ea5e9" />
                      </View>
                      <View>
                        <Text className="text-gray-900 font-semibold">
                          {bid.tasker?.firstName} {bid.tasker?.lastName}
                        </Text>
                        <Text className="text-gray-500 text-xs">
                          {formatDate(bid.createdAt)}
                        </Text>
                      </View>
                    </View>
                    <View className="items-end">
                      <Text className="text-green-600 text-lg font-bold">
                        {formatCurrency(bid.amount)}
                      </Text>
                      <View className={`px-2 py-0.5 rounded ${
                        bid.status === 'pending' ? 'bg-amber-50' :
                        bid.status === 'accepted' ? 'bg-green-50' :
                        'bg-red-50'
                      }`}>
                        <Text className={`text-xs font-semibold capitalize ${
                          bid.status === 'pending' ? 'text-amber-600' :
                          bid.status === 'accepted' ? 'text-green-600' :
                          'text-red-600'
                        }`}>
                          {bid.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Text className="text-gray-700 text-sm">
                    {bid.message}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Spacing for fixed button */}
        <View className="h-24" />
      </ScrollView>

      {/* Make Offer Button (Fixed at bottom) */}
      {!isMyTask && currentTask.status === 'open' && (
        <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <TouchableOpacity
            className="bg-sky-500 rounded-xl py-4 items-center"
            onPress={() => setShowOfferModal(true)}
          >
            <Text className="text-white text-base font-semibold">
              Make an Offer
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Make Offer Modal */}
      <MakeOfferModal
        visible={showOfferModal}
        onClose={() => setShowOfferModal(false)}
        onSuccess={handleOfferSuccess}
        taskId={taskId}
        taskTitle={currentTask.title}
        taskBudget={currentTask.budget}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%',
  },
});

export default TaskDetailScreen;
