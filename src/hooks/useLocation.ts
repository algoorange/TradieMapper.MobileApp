import { useState, useEffect } from 'react';
import * as ExpoLocation from 'expo-location';
import { Location } from '@/types';

export const useLocation = () => {
  const [location, setLocation] = useState<Location | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const requestPermission = async () => {
    const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
    return status === 'granted';
  };

  const getCurrentLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      const hasPermission = await requestPermission();
      if (!hasPermission) {
        setError('Location permission denied');
        setLoading(false);
        return null;
      }

      const currentLocation = await ExpoLocation.getCurrentPositionAsync({
        accuracy: ExpoLocation.Accuracy.Balanced,
      });

      const { latitude, longitude } = currentLocation.coords;

      // Reverse geocode to get address
      const addresses = await ExpoLocation.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      const address = addresses[0];
      const locationData: Location = {
        latitude,
        longitude,
        address: address
          ? `${address.street || ''} ${address.streetNumber || ''}`.trim()
          : undefined,
        city: address?.city,
        state: address?.region,
        country: address?.country,
        postcode: address?.postalCode,
      };

      setLocation(locationData);
      setLoading(false);
      return locationData;
    } catch (err: any) {
      setError(err.message || 'Failed to get location');
      setLoading(false);
      return null;
    }
  };

  return {
    location,
    error,
    loading,
    getCurrentLocation,
    requestPermission,
  };
};

