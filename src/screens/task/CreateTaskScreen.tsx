import React, { useState, useEffect } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MapView, { Marker, MapPressEvent, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { taskService } from '@/services/api';
import { RootStackParamList } from '@/types';
import { TASK_CATEGORIES } from '@/config/constants';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface LocationCoords {
  latitude: number;
  longitude: number;
  address?: string;
  city?: string;
  state?: string;
  postcode?: string;
}

const CreateTaskScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budget: '',
    budgetType: 'fixed' as 'fixed' | 'hourly',
  });

  const [selectedLocation, setSelectedLocation] = useState<LocationCoords | null>(null);
  const [mapRegion, setMapRegion] = useState({
    latitude: 40.7128,
    longitude: -74.0060,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  // Get user's current location on mount
  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setMapRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    } catch (error) {
      console.log('Failed to get location:', error);
    }
  };

  const handleMapPress = async (event: MapPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    
    // Set location immediately
    setSelectedLocation({
      latitude,
      longitude,
    });

    // Try to get address from reverse geocoding
    try {
      const addresses = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (addresses && addresses.length > 0) {
        const address = addresses[0];
        setSelectedLocation({
          latitude,
          longitude,
          address: `${address.street || ''} ${address.streetNumber || ''}`.trim(),
          city: address.city || '',
          state: address.region || '',
          postcode: address.postalCode || '',
        });
      }
    } catch (error) {
      console.log('Failed to get address:', error);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: any = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (!formData.budget || parseFloat(formData.budget) <= 0) {
      newErrors.budget = 'Please enter a valid budget';
    }

    if (!selectedLocation) {
      newErrors.location = 'Please select a location on the map';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const taskData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        budget: parseFloat(formData.budget),
        budgetType: formData.budgetType,
        location: {
          latitude: selectedLocation!.latitude,
          longitude: selectedLocation!.longitude,
          address: selectedLocation!.address,
          city: selectedLocation!.city,
          state: selectedLocation!.state,
          postcode: selectedLocation!.postcode,
        },
      };

      await taskService.createTask(taskData);
      
      Alert.alert(
        'Success',
        'Your task has been posted!',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Failed to create task. Please try again.'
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
          <View style={styles.header}>
            <Text style={styles.title}>Post a Task</Text>
            <Text style={styles.subtitle}>Fill in the details below</Text>
          </View>

          {/* Title */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Task Title <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              placeholder="e.g., Fix leaking kitchen faucet"
              value={formData.title}
              onChangeText={(text) => setFormData({ ...formData, title: text })}
            />
            {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
          </View>

          {/* Description */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Description <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.textArea, errors.description && styles.inputError]}
              placeholder="Describe your task in detail..."
              value={formData.description}
              onChangeText={(text) => setFormData({ ...formData, description: text })}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
          </View>

          {/* Category */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Category <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={[styles.input, styles.pickerButton, errors.category && styles.inputError]}
              onPress={() => setShowCategoryPicker(!showCategoryPicker)}
            >
              <Text style={formData.category ? styles.pickerText : styles.placeholderText}>
                {formData.category || 'Select a category'}
              </Text>
              <Ionicons
                name={showCategoryPicker ? 'chevron-up' : 'chevron-down'}
                size={20}
                color="#6b7280"
              />
            </TouchableOpacity>
            {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}

            {/* Category Options */}
            {showCategoryPicker && (
              <View style={styles.categoryList}>
                {TASK_CATEGORIES.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={styles.categoryOption}
                    onPress={() => {
                      setFormData({ ...formData, category });
                      setShowCategoryPicker(false);
                    }}
                  >
                    <Text style={styles.categoryText}>{category}</Text>
                    {formData.category === category && (
                      <Ionicons name="checkmark" size={20} color="#0ea5e9" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Budget */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Budget <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.budgetContainer}>
              <View style={[styles.input, styles.budgetInput, errors.budget && styles.inputError]}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={styles.budgetTextInput}
                  placeholder="0.00"
                  value={formData.budget}
                  onChangeText={(text) => setFormData({ ...formData, budget: text })}
                  keyboardType="decimal-pad"
                />
              </View>

              {/* Budget Type Toggle */}
              <View style={styles.budgetTypeContainer}>
                <TouchableOpacity
                  style={[
                    styles.budgetTypeButton,
                    formData.budgetType === 'fixed' && styles.budgetTypeButtonActive,
                  ]}
                  onPress={() => setFormData({ ...formData, budgetType: 'fixed' })}
                >
                  <Text
                    style={[
                      styles.budgetTypeText,
                      formData.budgetType === 'fixed' && styles.budgetTypeTextActive,
                    ]}
                  >
                    Fixed
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.budgetTypeButton,
                    formData.budgetType === 'hourly' && styles.budgetTypeButtonActive,
                  ]}
                  onPress={() => setFormData({ ...formData, budgetType: 'hourly' })}
                >
                  <Text
                    style={[
                      styles.budgetTypeText,
                      formData.budgetType === 'hourly' && styles.budgetTypeTextActive,
                    ]}
                  >
                    Hourly
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {errors.budget && <Text style={styles.errorText}>{errors.budget}</Text>}
          </View>

          {/* Location Map */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              Task Location <Text style={styles.required}>*</Text>
            </Text>
            <Text style={styles.helperText}>Tap on the map to select your location</Text>
            
            {/* Map Preview */}
            <View style={styles.mapContainer}>
              <MapView
                style={styles.map}
                provider={PROVIDER_GOOGLE}
                region={mapRegion}
                onPress={handleMapPress}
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
            </View>

            {/* Selected Location Info */}
            {selectedLocation && (
              <View style={styles.locationInfo}>
                <Ionicons name="location" size={20} color="#10b981" />
                <View style={styles.locationTextContainer}>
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

            {errors.location && <Text style={styles.errorText}>{errors.location}</Text>}
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.submitButtonText}>Post Task</Text>
            )}
          </TouchableOpacity>

          {/* Bottom Spacing */}
          <View style={{ height: 40 }} />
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
    paddingHorizontal: 20,
  },
  header: {
    paddingVertical: 20,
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
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  required: {
    color: '#ef4444',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  inputError: {
    borderColor: '#ef4444',
  },
  textArea: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1f2937',
    height: 100,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
  pickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerText: {
    fontSize: 16,
    color: '#1f2937',
  },
  placeholderText: {
    fontSize: 16,
    color: '#9ca3af',
  },
  categoryList: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    marginTop: 8,
    overflow: 'hidden',
  },
  categoryOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  categoryText: {
    fontSize: 16,
    color: '#1f2937',
  },
  budgetContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  budgetInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6b7280',
    marginRight: 8,
  },
  budgetTextInput: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
  },
  budgetTypeContainer: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 4,
  },
  budgetTypeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  budgetTypeButtonActive: {
    backgroundColor: '#ffffff',
  },
  budgetTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  budgetTypeTextActive: {
    color: '#0ea5e9',
  },
  helperText: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 12,
  },
  mapContainer: {
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  locationInfo: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#d1fae5',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065f46',
  },
  locationSubtext: {
    fontSize: 12,
    color: '#047857',
    marginTop: 2,
  },
  submitButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CreateTaskScreen;
