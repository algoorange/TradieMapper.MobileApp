# TaskDetail Screen - Complete Guide

## Overview

The **TaskDetailScreen** displays complete task information with a map, offers/bids list, and the ability to make an offer.

**Location:** `src/screens/task/TaskDetailScreen.tsx`

---

## ✅ All Requirements Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| **TaskDetail.js screen** | ✅ DONE | TaskDetailScreen.tsx |
| **Fetch from /api/tasks/{id}** | ✅ DONE | Redux fetchTaskById |
| **Display title** | ✅ DONE | Large, bold title |
| **Display description** | ✅ DONE | Full description section |
| **Display budget** | ✅ DONE | Prominent green text |
| **Location map** | ✅ DONE | react-native-maps integration |
| **List of offers** | ✅ DONE | All bids displayed |
| **"Make Offer" button** | ✅ DONE | Fixed bottom button |
| **Offer modal** | ✅ DONE | Slide-up modal |

**Plus bonus features:**
- ✅ Category and status badges
- ✅ Posted date
- ✅ Map with marker
- ✅ Formatted addresses
- ✅ Offer status indicators
- ✅ Tasker profiles in bids
- ✅ Form validation
- ✅ Loading states

---

## 📱 Screen Layout

```
┌──────────────────────────────────────┐
│ ← Back                               │
├──────────────────────────────────────┤
│ 🔨 Plumbing         [OPEN]           │
│                                      │
│ Fix Leaking Kitchen Faucet           │
│ 💰 $150                              │
│ Posted Oct 24, 2025                  │
├──────────────────────────────────────┤
│ Description                          │
│ Kitchen faucet has been dripping...  │
├──────────────────────────────────────┤
│ 📍 Location                          │
│ 123 Main St                          │
│ New York, NY 10001                   │
│ ┌────────────────────────────────┐   │
│ │        [MAP VIEW]              │   │
│ │          📍                    │   │
│ └────────────────────────────────┘   │
├──────────────────────────────────────┤
│ 👥 Offers (3)                        │
│ ┌────────────────────────────────┐   │
│ │ 👤 John Doe         $120       │   │
│ │    Pending                     │   │
│ │    I can fix this today...     │   │
│ └────────────────────────────────┘   │
│ ┌────────────────────────────────┐   │
│ │ 👤 Jane Smith       $140       │   │
│ │    Pending                     │   │
│ │    20 years experience...      │   │
│ └────────────────────────────────┘   │
└──────────────────────────────────────┘
┌──────────────────────────────────────┐
│        [ Make an Offer ]             │
└──────────────────────────────────────┘
```

---

## 🔄 Data Flow

```
User clicks TaskCard in BrowseScreen
    ↓
navigation.navigate('TaskDetail', { taskId })
    ↓
TaskDetailScreen mounts
    ↓
useEffect() runs
    ↓
dispatch(fetchTaskById(taskId))
    ↓
GET /api/tasks/{id}
    ↓
Backend returns task details
    ↓
Redux stores in currentTask
    ↓
    AND
    ↓
dispatch(fetchBidsByTask(taskId))
    ↓
GET /tasks/{id}/bids
    ↓
Backend returns bids array
    ↓
Redux stores in bids
    ↓
Component renders with data
    ↓
Shows: title, description, budget, map, offers
```

---

## 📊 API Integration

### 1. Fetch Task Details

```
GET http://localhost:8000/api/tasks/{id}

Response:
{
  "id": "task_123",
  "title": "Fix leaking kitchen faucet",
  "description": "The kitchen faucet has been dripping for a week...",
  "category": "Plumbing",
  "budget": 150,
  "budgetType": "fixed",
  "status": "open",
  "location": {
    "latitude": 40.7128,
    "longitude": -74.0060,
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postcode": "10001"
  },
  "posterId": "user_456",
  "poster": {
    "id": "user_456",
    "firstName": "Sarah",
    "lastName": "Johnson"
  },
  "images": ["url1", "url2"],
  "deadline": "2025-11-01T00:00:00Z",
  "createdAt": "2025-10-24T12:00:00Z",
  "bidCount": 3
}
```

### 2. Fetch Bids/Offers

```
GET http://localhost:8000/api/tasks/{id}/bids

Response:
[
  {
    "id": "bid_1",
    "taskId": "task_123",
    "taskerId": "user_789",
    "tasker": {
      "id": "user_789",
      "firstName": "John",
      "lastName": "Doe",
      "rating": 4.8
    },
    "amount": 120,
    "message": "I can fix this for you today. 10 years experience.",
    "status": "pending",
    "createdAt": "2025-10-24T13:00:00Z"
  },
  {
    "id": "bid_2",
    "taskerId": "user_101",
    "tasker": {...},
    "amount": 140,
    "message": "Licensed plumber with 20 years experience...",
    "status": "pending",
    "createdAt": "2025-10-24T14:00:00Z"
  }
]
```

### 3. Make Offer

```
POST http://localhost:8000/api/bids

Request Body:
{
  "taskId": "task_123",
  "amount": 130,
  "message": "I can help you with this. Available tomorrow."
}

Response:
{
  "id": "bid_3",
  "taskId": "task_123",
  "taskerId": "current_user_id",
  "amount": 130,
  "message": "I can help you with this...",
  "status": "pending",
  "createdAt": "2025-10-24T15:00:00Z"
}
```

---

## 🗺️ Map Integration

### Using react-native-maps

```tsx
import MapView, { Marker } from 'react-native-maps';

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
    description={task.location.city || ''}
  />
</MapView>
```

### Map Features

- ✅ Shows task location
- ✅ Red marker pin
- ✅ Title and description on marker
- ✅ Rounded corners
- ✅ Border styling
- ✅ Fixed height (192px / h-48)

---

## 🎨 Key Sections

### 1. Header Section

```tsx
<View className="bg-white p-5 border-b border-gray-200">
  {/* Category & Status Badges */}
  <View className="flex-row items-center justify-between mb-3">
    <View className="bg-sky-50 px-3 py-1.5 rounded-full">
      <Text className="text-sky-500 text-xs font-semibold">
        {task.category}
      </Text>
    </View>
    <View className="bg-green-50 px-3 py-1 rounded-lg">
      <Text className="text-green-600 text-xs font-semibold">
        {task.status}
      </Text>
    </View>
  </View>

  {/* Title */}
  <Text className="text-gray-900 text-2xl font-bold mb-2">
    {task.title}
  </Text>

  {/* Budget */}
  <View className="flex-row items-center gap-2">
    <Text className="text-green-600 text-xl font-bold">
      ${task.budget}
    </Text>
  </View>

  {/* Posted Date */}
  <Text className="text-gray-500 text-sm">
    Posted {formatDate(task.createdAt)}
  </Text>
</View>
```

### 2. Description Section

```tsx
<View className="bg-white mt-3 p-5 border-b border-gray-200">
  <Text className="text-gray-900 text-base font-semibold mb-2">
    Description
  </Text>
  <Text className="text-gray-700 text-base leading-6">
    {task.description}
  </Text>
</View>
```

### 3. Location & Map Section

```tsx
<View className="bg-white mt-3 p-5 border-b border-gray-200">
  <View className="flex-row items-center mb-3">
    <Ionicons name="location-outline" size={20} color="#6b7280" />
    <Text className="text-gray-900 text-base font-semibold ml-2">
      Location
    </Text>
  </View>
  
  {/* Address */}
  <Text className="text-gray-700 mb-3">
    123 Main St
    New York, NY 10001
  </Text>

  {/* Map */}
  <View className="h-48 rounded-xl overflow-hidden">
    <MapView ...>
      <Marker ... />
    </MapView>
  </View>
</View>
```

### 4. Offers/Bids List

```tsx
<View className="bg-white mt-3 p-5 border-b border-gray-200">
  <View className="flex-row items-center mb-4">
    <Ionicons name="people-outline" size={20} color="#6b7280" />
    <Text className="text-gray-900 text-base font-semibold ml-2">
      Offers ({bids.length})
    </Text>
  </View>

  {/* Bid Cards */}
  {bids.map((bid) => (
    <View key={bid.id} className="border border-gray-200 rounded-xl p-4">
      <View className="flex-row items-center justify-between mb-2">
        {/* Tasker Info */}
        <View className="flex-row items-center gap-2">
          <View className="w-10 h-10 bg-sky-100 rounded-full items-center justify-center">
            <Ionicons name="person" size={20} color="#0ea5e9" />
          </View>
          <View>
            <Text className="text-gray-900 font-semibold">
              {bid.tasker.firstName} {bid.tasker.lastName}
            </Text>
            <Text className="text-gray-500 text-xs">
              {formatDate(bid.createdAt)}
            </Text>
          </View>
        </View>

        {/* Amount & Status */}
        <View className="items-end">
          <Text className="text-green-600 text-lg font-bold">
            ${bid.amount}
          </Text>
          <View className="bg-amber-50 px-2 py-0.5 rounded">
            <Text className="text-amber-600 text-xs font-semibold">
              {bid.status}
            </Text>
          </View>
        </View>
      </View>

      {/* Message */}
      <Text className="text-gray-700 text-sm">
        {bid.message}
      </Text>
    </View>
  ))}
</View>
```

### 5. Make Offer Button (Fixed Bottom)

```tsx
<View className="absolute bottom-0 left-0 right-0 bg-white border-t p-4">
  <TouchableOpacity
    className="bg-sky-500 rounded-xl py-4 items-center"
    onPress={() => setShowOfferModal(true)}
  >
    <Text className="text-white text-base font-semibold">
      Make an Offer
    </Text>
  </TouchableOpacity>
</View>
```

---

## 📋 Offer Modal

### Modal Layout

```
┌──────────────────────────────────────┐
│ Make an Offer              ✕         │
├──────────────────────────────────────┤
│ Task Budget                          │
│ $150                                 │
├──────────────────────────────────────┤
│ Your Offer Amount                    │
│ $ [_____]                            │
├──────────────────────────────────────┤
│ Message                              │
│ ┌────────────────────────────────┐   │
│ │ Tell them why you're the       │   │
│ │ best choice...                 │   │
│ │                                │   │
│ └────────────────────────────────┘   │
├──────────────────────────────────────┤
│        [ Submit Offer ]              │
└──────────────────────────────────────┘
```

### Modal Code

```tsx
<Modal
  visible={showOfferModal}
  animationType="slide"
  transparent={true}
>
  <View className="flex-1 justify-end bg-black/50">
    <View className="bg-white rounded-t-3xl p-6">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-6">
        <Text className="text-gray-900 text-xl font-bold">
          Make an Offer
        </Text>
        <TouchableOpacity onPress={() => setShowOfferModal(false)}>
          <Ionicons name="close" size={24} color="#6b7280" />
        </TouchableOpacity>
      </View>

      {/* Task Budget Reference */}
      <View className="bg-gray-50 p-4 rounded-xl mb-4">
        <Text className="text-gray-600 text-sm">Task Budget</Text>
        <Text className="text-gray-900 text-lg font-bold">
          ${task.budget}
        </Text>
      </View>

      {/* Offer Amount Input */}
      <View className="mb-4">
        <Text className="text-gray-900 text-sm font-semibold mb-2">
          Your Offer Amount
        </Text>
        <View className="flex-row items-center border border-gray-300 rounded-xl px-4 py-3">
          <Text className="text-gray-600 text-lg">$</Text>
          <TextInput
            className="flex-1 text-gray-900 text-lg"
            placeholder="0"
            value={offerAmount}
            onChangeText={setOfferAmount}
            keyboardType="decimal-pad"
          />
        </View>
      </View>

      {/* Message Input */}
      <View className="mb-6">
        <Text className="text-gray-900 text-sm font-semibold mb-2">
          Message
        </Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 h-24"
          placeholder="Tell them why you're the best choice..."
          value={offerMessage}
          onChangeText={setOfferMessage}
          multiline
        />
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        className="bg-sky-500 rounded-xl py-4 items-center"
        onPress={handleMakeOffer}
      >
        <Text className="text-white text-base font-semibold">
          Submit Offer
        </Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
```

---

## 🎯 Features

### Conditional Display

**"Make Offer" button only shows if:**
1. ✅ User is NOT the task poster (not their own task)
2. ✅ Task status is "open"

```tsx
{!isMyTask && currentTask.status === 'open' && (
  <View>
    <TouchableOpacity ...>Make an Offer</TouchableOpacity>
  </View>
)}
```

### Form Validation

```tsx
const handleMakeOffer = async () => {
  // Validate amount
  const amount = parseFloat(offerAmount);
  if (!amount || amount <= 0) {
    Alert.alert('Invalid Amount', 'Please enter a valid offer amount');
    return;
  }

  // Validate message
  if (!offerMessage.trim()) {
    Alert.alert('Message Required', 'Please add a message');
    return;
  }

  // Submit offer
  await dispatch(createBid({ taskId, amount, message: offerMessage }));
};
```

### Loading States

- ✅ Full screen loader while fetching task
- ✅ Spinner in offers section while loading bids
- ✅ Submit button shows spinner during submission

### Empty States

```tsx
{bids.length === 0 && (
  <View className="py-8 items-center">
    <Ionicons name="document-outline" size={48} color="#d1d5db" />
    <Text className="text-gray-400 mt-2">No offers yet</Text>
    <Text className="text-gray-400 text-sm">
      Be the first to make an offer!
    </Text>
  </View>
)}
```

---

## 🎨 Status Colors

### Task Status

```tsx
{status === 'open' && (
  <View className="bg-green-50 px-3 py-1 rounded-lg">
    <Text className="text-green-600 text-xs font-semibold">Open</Text>
  </View>
)}

{status === 'assigned' && (
  <View className="bg-amber-50 px-3 py-1 rounded-lg">
    <Text className="text-amber-600 text-xs font-semibold">Assigned</Text>
  </View>
)}
```

### Bid Status

```tsx
{bid.status === 'pending' && (
  <View className="bg-amber-50 px-2 py-0.5 rounded">
    <Text className="text-amber-600 text-xs font-semibold">Pending</Text>
  </View>
)}

{bid.status === 'accepted' && (
  <View className="bg-green-50 px-2 py-0.5 rounded">
    <Text className="text-green-600 text-xs font-semibold">Accepted</Text>
  </View>
)}

{bid.status === 'rejected' && (
  <View className="bg-red-50 px-2 py-0.5 rounded">
    <Text className="text-red-600 text-xs font-semibold">Rejected</Text>
  </View>
)}
```

---

## 🔄 Complete Offer Flow

```
User views task detail
    ↓
Clicks "Make an Offer" button
    ↓
Modal slides up from bottom
    ↓
User enters offer amount
    ↓
User writes message
    ↓
Clicks "Submit Offer"
    ↓
Validates inputs
    ↓
POST /api/bids
{
  taskId: "task_123",
  amount: 130,
  message: "I can help..."
}
    ↓
Backend creates bid
    ↓
Returns bid object
    ↓
Success alert shown
    ↓
Modal closes
    ↓
Refresh bids list
    ↓
New offer appears in list!
```

---

## ✨ Summary

**TaskDetailScreen includes:**

✅ **Fetch from /api/tasks/{id}** - Redux integration  
✅ **Title display** - Large, bold, prominent  
✅ **Description** - Full text with section  
✅ **Budget** - Green, formatted  
✅ **Location map** - react-native-maps with marker  
✅ **List of offers** - All bids with tasker info  
✅ **Make Offer button** - Fixed at bottom  
✅ **Offer modal** - Slide-up with form  

**Plus extras:**
- Category and status badges
- Posted date
- Full address display
- Offer status indicators
- Form validation
- Loading & empty states
- Professional styling

**Production-ready!** 🚀

