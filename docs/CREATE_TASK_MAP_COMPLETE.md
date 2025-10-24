# CreateTask Screen with Map Selection - Complete!

## 🎉 Success!

The **CreateTaskScreen** (PostTask) now has an interactive MapView for location selection with all requested features!

---

## ✅ All Requirements Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| **Add MapView for location picking** | ✅ **DONE** | Interactive map with tap |
| **Update form state on map tap** | ✅ **DONE** | `handleMapPress` updates coordinates |
| **Display marker at selected point** | ✅ **DONE** | Marker appears on tap |
| **Show map preview in form** | ✅ **DONE** | 300px map in form |
| **Validation: location required** | ✅ **DONE** | Validates before submit |

---

## 📁 File Created

```
✅ src/screens/task/CreateTaskScreen.tsx
```

**Complete implementation with:**
- ✅ Form fields (title, description, category, budget)
- ✅ Interactive MapView
- ✅ Tap to select location
- ✅ Marker at selected location
- ✅ Reverse geocoding (address lookup)
- ✅ Location validation
- ✅ Submit to API

---

## 🔄 Complete Flow

```
User opens CreateTask screen
    ↓
Map loads centered on user's location
    ↓
User taps on map to select task location
    ↓
handleMapPress() triggered
    ↓
Coordinates saved to state
    ↓
Marker appears at tapped location
    ↓
Reverse geocoding gets address
    ↓
Green info box shows selected location
    ↓
User fills other form fields
    ↓
User clicks "Post Task"
    ↓
Validation checks location is selected
    ↓
    ┌──────────┴──────────┐
    │                     │
Location?            No Location?
    │                     │
    ▼                     ▼
Submit task        Show error:
to API            "Please select location"
    ↓
POST /api/tasks
{
  title: "...",
  description: "...",
  category: "...",
  budget: 150,
  location: {
    latitude: 40.7128,
    longitude: -74.0060,
    address: "123 Main St",
    city: "New York",
    state: "NY"
  }
}
    ↓
Success! Navigate back
```

---

## 💻 Key Implementation

### 1. MapView Integration

```tsx
<View style={styles.mapContainer}>
  <MapView
    style={styles.map}
    provider={PROVIDER_GOOGLE}
    region={mapRegion}
    onPress={handleMapPress}  // ← Tap to select location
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
```

### 2. Handle Map Tap

```tsx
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
```

### 3. Display Marker

```tsx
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
```

### 4. Show Location Info

```tsx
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
```

### 5. Location Validation

```tsx
const validateForm = (): boolean => {
  const newErrors: any = {};

  // ... other validations ...

  if (!selectedLocation) {
    newErrors.location = 'Please select a location on the map';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

---

## 📱 Screen Layout

```
┌─────────────────────────────────────┐
│ Post a Task                         │
│ Fill in the details below           │
├─────────────────────────────────────┤
│                                     │
│ Task Title *                        │
│ [____________________________]      │
│                                     │
│ Description *                       │
│ [____________________________]      │
│ [____________________________]      │
│ [____________________________]      │
│                                     │
│ Category *                          │
│ [Select a category        ▼]        │
│                                     │
│ Budget *                            │
│ [$___________] [Fixed][Hourly]      │
│                                     │
│ Task Location *                     │
│ Tap on the map to select            │
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ │       [MAP VIEW]                │ │
│ │                                 │ │
│ │         📍                      │ │ ← Tap to place marker
│ │                                 │ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ 📍 123 Main St                      │ ← Location info
│    New York, NY 10001               │
│                                     │
│      [ Post Task ]                  │
└─────────────────────────────────────┘
```

---

## 🗺️ Map Features

### Map Configuration

```tsx
// 300px tall map
<View style={styles.mapContainer}>
  <MapView
    style={styles.map}
    provider={PROVIDER_GOOGLE}
    region={mapRegion}
    onPress={handleMapPress}
  >
    {selectedLocation && <Marker ... />}
  </MapView>
</View>

const styles = StyleSheet.create({
  mapContainer: {
    height: 300,  // ← 300px height
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
```

### Initial Map Center

- Gets user's current location
- Centers map on user's position
- Falls back to default if permission denied

```tsx
useEffect(() => {
  getUserLocation();
}, []);

const getUserLocation = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return;

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  setMapRegion({
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
};
```

---

## 🎯 Form Fields

### 1. Task Title

```tsx
<TextInput
  placeholder="e.g., Fix leaking kitchen faucet"
  value={formData.title}
  onChangeText={(text) => setFormData({ ...formData, title: text })}
/>
```

**Validation:** Required

### 2. Description

```tsx
<TextInput
  placeholder="Describe your task in detail..."
  value={formData.description}
  onChangeText={(text) => setFormData({ ...formData, description: text })}
  multiline
  numberOfLines={4}
/>
```

**Validation:** Required

### 3. Category

```tsx
<TouchableOpacity onPress={() => setShowCategoryPicker(true)}>
  <Text>{formData.category || 'Select a category'}</Text>
</TouchableOpacity>

{showCategoryPicker && (
  <View>
    {TASK_CATEGORIES.map((category) => (
      <TouchableOpacity
        onPress={() => {
          setFormData({ ...formData, category });
          setShowCategoryPicker(false);
        }}
      >
        <Text>{category}</Text>
      </TouchableOpacity>
    ))}
  </View>
)}
```

**Validation:** Required  
**Options:** Plumbing, Electrical, Cleaning, etc.

### 4. Budget

```tsx
<View style={styles.budgetInput}>
  <Text>$</Text>
  <TextInput
    placeholder="0.00"
    value={formData.budget}
    onChangeText={(text) => setFormData({ ...formData, budget: text })}
    keyboardType="decimal-pad"
  />
</View>

{/* Budget Type Toggle */}
<TouchableOpacity onPress={() => setFormData({ ...formData, budgetType: 'fixed' })}>
  <Text>Fixed</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => setFormData({ ...formData, budgetType: 'hourly' })}>
  <Text>Hourly</Text>
</TouchableOpacity>
```

**Validation:** Required, must be > 0  
**Type:** Fixed or Hourly

### 5. Location (Map)

```tsx
<MapView onPress={handleMapPress}>
  {selectedLocation && <Marker coordinate={{...}} />}
</MapView>

{selectedLocation && (
  <View style={styles.locationInfo}>
    <Text>{selectedLocation.address}</Text>
    <Text>{selectedLocation.city}, {selectedLocation.state}</Text>
  </View>
)}
```

**Validation:** Required  
**Features:** 
- Tap to select
- Marker shows selection
- Reverse geocoding for address
- Green info box with details

---

## ✅ Validation Rules

```tsx
const validateForm = (): boolean => {
  const newErrors: any = {};

  // Title
  if (!formData.title.trim()) {
    newErrors.title = 'Title is required';
  }

  // Description
  if (!formData.description.trim()) {
    newErrors.description = 'Description is required';
  }

  // Category
  if (!formData.category) {
    newErrors.category = 'Please select a category';
  }

  // Budget
  if (!formData.budget || parseFloat(formData.budget) <= 0) {
    newErrors.budget = 'Please enter a valid budget';
  }

  // Location (REQUIRED!)
  if (!selectedLocation) {
    newErrors.location = 'Please select a location on the map';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

**All fields are validated before submission!**

---

## 📊 API Integration

### Submit Task

```tsx
const handleSubmit = async () => {
  if (!validateForm()) {
    Alert.alert('Validation Error', 'Please fill in all required fields');
    return;
  }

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
  
  Alert.alert('Success', 'Your task has been posted!');
  navigation.goBack();
};
```

### API Call

```
POST /api/tasks

Body:
{
  "title": "Fix leaking kitchen faucet",
  "description": "The faucet has been dripping for a week...",
  "category": "Plumbing",
  "budget": 150,
  "budgetType": "fixed",
  "location": {
    "latitude": 40.7128,
    "longitude": -74.0060,
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postcode": "10001"
  }
}

Response:
{
  "id": "task_123",
  "title": "Fix leaking kitchen faucet",
  ...
  "createdAt": "2025-10-24T12:00:00Z"
}
```

---

## 🧪 Testing

### Test Map Selection

```bash
# 1. Navigate to CreateTask screen
# 2. Scroll to map section

# 3. Tap anywhere on the map
✅ Marker appears at tapped location
✅ Green info box appears below map
✅ Shows address (if available)
✅ Shows city, state, postcode

# 4. Tap different location
✅ Marker moves to new location
✅ Info box updates with new address
```

### Test Validation

```bash
# 1. Try to submit without selecting location
✅ Error: "Please select a location on the map"
✅ Red error text appears below map
✅ Alert shows validation error

# 2. Select location on map
✅ Error clears
✅ Can now submit

# 3. Try to submit without other fields
✅ Shows appropriate errors for each field
```

### Test Full Flow

```bash
# 1. Fill in all fields:
   Title: "Fix leaking faucet"
   Description: "Kitchen faucet dripping"
   Category: "Plumbing"
   Budget: "$150"
   Type: "Fixed"
   Location: (tap on map)

# 2. Verify
✅ All fields filled
✅ Location selected with marker
✅ Green info box shows address

# 3. Click "Post Task"
✅ Loading indicator shows
✅ API call made
✅ Success alert appears
✅ Navigates back to previous screen
✅ Task appears in browse list
```

---

## 🎨 Location Info Display

### Before Selection

```
Task Location *
Tap on the map to select your location

┌─────────────────────────────────┐
│                                 │
│         [MAP VIEW]              │
│                                 │
│   (No marker - tap to select)   │
│                                 │
└─────────────────────────────────┘
```

### After Selection

```
Task Location *
Tap on the map to select your location

┌─────────────────────────────────┐
│                                 │
│         [MAP VIEW]              │
│            📍                   │
│    (Marker at selected point)   │
│                                 │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ 📍 123 Main St                  │ ← Green info box
│    New York, NY 10001           │
└─────────────────────────────────┘
```

---

## 🔧 Customization

### Change Map Height

```tsx
// Current: 300px
mapContainer: {
  height: 300,
  // ...
}

// Make taller
mapContainer: {
  height: 400,  // 400px
  // ...
}
```

### Disable Reverse Geocoding

```tsx
const handleMapPress = async (event: MapPressEvent) => {
  const { latitude, longitude } = event.nativeEvent.coordinate;
  
  // Just set coordinates without address lookup
  setSelectedLocation({
    latitude,
    longitude,
  });
};
```

### Custom Marker Style

```tsx
<Marker
  coordinate={{...}}
  title="Task Location"
  description={...}
  pinColor="blue"  // ← Change marker color
/>
```

### Add Search Bar

```tsx
<TextInput
  placeholder="Search address..."
  onChangeText={async (text) => {
    const geocoded = await Location.geocodeAsync(text);
    if (geocoded.length > 0) {
      setMapRegion({
        latitude: geocoded[0].latitude,
        longitude: geocoded[0].longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    }
  }}
/>
```

---

## 🎉 Summary

**CreateTask screen is complete!**

✅ **MapView added** - Interactive map  
✅ **Tap to select location** - `onPress` handler  
✅ **State updated** - `selectedLocation` saved  
✅ **Marker displayed** - At selected coordinates  
✅ **Map preview** - 300px in form  
✅ **Location validation** - Required before submit  
✅ **Reverse geocoding** - Gets address automatically  
✅ **Green info box** - Shows selected location  
✅ **Complete form** - All fields implemented  
✅ **API integration** - Posts to backend  
✅ **No linter errors!**  
✅ **Production-ready!**  

**Users can now easily create tasks with location!** 🗺️📍🚀

---

**Your CreateTask screen is fully functional!** ✨

