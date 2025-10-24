import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import MapView, { Marker, Region, MapPressEvent } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useAuthContext } from '@/context/AuthContext';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { RootStackParamList, Location as LocationType } from '@/types';
import { TASK_CATEGORIES } from '@/config/constants';
import { taskService } from '@/services/api';

type EditTaskRouteProp = RouteProp<RootStackParamList, 'EditTask'>;

const EditTaskScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<EditTaskRouteProp>();
  const { user } = useAuthContext();
  const { taskId } = route.params;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(TASK_CATEGORIES[0] || '');
  const [budget, setBudget] = useState('');
  const [budgetType, setBudgetType] = useState<'fixed' | 'hourly'>('fixed');
  const [selectedLocation, setSelectedLocation] = useState<LocationType | null>(null);
  const [mapRegion, setMapRegion] = useState<Region | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    loadTask();
  }, [taskId]);

  const loadTask = async () => {
    try {
      setIsLoading(true);
      const task = await taskService.getTaskById(taskId);

      setTitle(task.title);
      setDescription(task.description);
      setCategory(task.category);
      setBudget(task.budget.toString());
      setBudgetType(task.budgetType);
      setSelectedLocation(task.location);

      if (task.location) {
        setMapRegion({
          latitude: task.location.latitude,
          longitude: task.location.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      } else {
        // Get user's current location
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          const location = await Location.getCurrentPositionAsync({});
          setMapRegion({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          });
        }
      }
    } catch (error) {
      console.error('Failed to load task:', error);
      Alert.alert('Error', 'Failed to load task details');
      navigation.goBack();
    } finally {
      setIsLoading(false);
    }
  };

  const handleMapPress = async (event: MapPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setSelectedLocation({ latitude, longitude });

    try {
      const addresses = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (addresses && addresses.length > 0) {
        const address = addresses[0];
        setSelectedLocation({
          latitude,
          longitude,
          address: `${address.street || ''} ${address.streetNumber || ''}`.trim(),
          city: address.city || '',
          state: address.region || '',
          country: address.country || '',
          postcode: address.postalCode || '',
        });
      }
    } catch (error) {
      console.log('Failed to get address:', error);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    if (!title.trim()) newErrors.title = 'Task title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!category) newErrors.category = 'Category is required';
    if (!budget || parseFloat(budget) <= 0) newErrors.budget = 'Valid budget is required';
    if (!selectedLocation) newErrors.location = 'Please select a location on the map';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSaving(true);
    try {
      const updatedTask = {
        title,
        description,
        category,
        budget: parseFloat(budget),
        budgetType,
        location: selectedLocation!,
      };

      await taskService.updateTask(taskId, updatedTask);
      Alert.alert('Success', 'Task updated successfully!');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to update task. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await taskService.deleteTask(taskId);
              Alert.alert('Success', 'Task deleted successfully!');
              navigation.goBack();
            } catch (error: any) {
              Alert.alert('Error', 'Failed to delete task');
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0ea5e9" />
          <Text style={styles.loadingText}>Loading task...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1f2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Task</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.content}>
          <Input
            label="Task Title"
            placeholder="e.g., Fix leaking kitchen faucet"
            value={title}
            onChangeText={setTitle}
            error={errors.title}
            containerClassName="mb-4"
          />

          <Input
            label="Description"
            placeholder="Provide a detailed description..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            error={errors.description}
            containerClassName="mb-4"
            inputClassName="h-28"
          />

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Category</Text>
            <View style={[styles.pickerContainer, errors.category && styles.inputError]}>
              <Picker
                selectedValue={category}
                onValueChange={(itemValue) => setCategory(itemValue)}
                style={styles.picker}
              >
                {TASK_CATEGORIES.map((cat) => (
                  <Picker.Item key={cat} label={cat} value={cat} />
                ))}
              </Picker>
            </View>
            {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}
          </View>

          <View style={styles.budgetRow}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Input
                label="Budget"
                placeholder="e.g., 150"
                value={budget}
                onChangeText={setBudget}
                keyboardType="numeric"
                error={errors.budget}
              />
            </View>
            <View style={styles.budgetTypeContainer}>
              <TouchableOpacity
                style={[styles.budgetTypeButton, budgetType === 'fixed' && styles.budgetTypeActive]}
                onPress={() => setBudgetType('fixed')}
              >
                <Text style={[styles.budgetTypeText, budgetType === 'fixed' && styles.budgetTypeTextActive]}>
                  Fixed
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.budgetTypeButton, budgetType === 'hourly' && styles.budgetTypeActive]}
                onPress={() => setBudgetType('hourly')}
              >
                <Text style={[styles.budgetTypeText, budgetType === 'hourly' && styles.budgetTypeTextActive]}>
                  Hourly
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Task Location</Text>
            <Text style={styles.hint}>Tap on the map to update location</Text>
            <View style={[styles.mapContainer, errors.location && styles.inputError]}>
              {mapRegion ? (
                <MapView
                  style={styles.map}
                  region={mapRegion}
                  onPress={handleMapPress}
                  onRegionChangeComplete={setMapRegion}
                >
                  {selectedLocation && (
                    <Marker
                      coordinate={{
                        latitude: selectedLocation.latitude,
                        longitude: selectedLocation.longitude,
                      }}
                      title="Task Location"
                      description={selectedLocation.address || 'Selected location'}
                    />
                  )}
                </MapView>
              ) : (
                <View style={styles.mapPlaceholder}>
                  <ActivityIndicator size="large" color="#0ea5e9" />
                </View>
              )}
            </View>
            {errors.location && <Text style={styles.errorText}>{errors.location}</Text>}

            {selectedLocation && (
              <View style={styles.locationInfo}>
                <Ionicons name="location" size={20} color="#10b981" />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={styles.locationText}>
                    {selectedLocation.address || 'Location selected'}
                  </Text>
                  {selectedLocation.city && (
                    <Text style={styles.locationSubtext}>
                      {selectedLocation.city}
                      {selectedLocation.state && `, ${selectedLocation.state}`}
                      {selectedLocation.postcode && ` ${selectedLocation.postcode}`}
                    </Text>
                  )}
                </View>
              </View>
            )}
          </View>

          <Button
            title="Save Changes"
            onPress={handleSave}
            loading={isSaving}
            fullWidth
          />

          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={20} color="#ef4444" />
            <Text style={styles.deleteButtonText}>Delete Task</Text>
          </TouchableOpacity>
        </View>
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
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  content: {
    padding: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  hint: {
    fontSize: 13,
    color: '#9ca3af',
    marginBottom: 12,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  picker: {
    height: 50,
  },
  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    fontSize: 13,
    color: '#ef4444',
    marginTop: 4,
  },
  budgetRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  budgetTypeContainer: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 4,
    marginTop: 28,
  },
  budgetTypeButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  budgetTypeActive: {
    backgroundColor: '#0ea5e9',
  },
  budgetTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  budgetTypeTextActive: {
    color: '#ffffff',
  },
  mapContainer: {
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
  },
  locationInfo: {
    flexDirection: 'row',
    backgroundColor: '#d1fae5',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#a7f3d0',
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065f46',
  },
  locationSubtext: {
    fontSize: 13,
    color: '#047857',
    marginTop: 2,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ef4444',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 12,
    gap: 8,
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
  },
});

export default EditTaskScreen;
