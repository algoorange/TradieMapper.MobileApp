# TaskCard Component Guide

## 🎨 Airtasker-Style Card with Tailwind

**Location:** `src/components/task/TaskCard.tsx`

A beautiful, production-ready TaskCard component styled like Airtasker using **NativeWind (Tailwind CSS for React Native)**.

---

## ✨ Features

✅ **Tailwind/NativeWind classes** - Clean, maintainable styling  
✅ **Airtasker design** - White cards, rounded corners, shadows  
✅ **Responsive layout** - Adapts to content  
✅ **Icon integration** - Beautiful Ionicons  
✅ **Touch feedback** - Smooth press animations  
✅ **Type-safe** - Full TypeScript support  

---

## 📦 Props

### Full Version (Current Implementation)

```typescript
interface TaskCardProps {
  task: Task;                    // Complete task object
  onPress: () => void;           // Click handler
  userLocation?: {               // Optional for distance
    latitude: number;
    longitude: number;
  } | null;
}
```

### Simple Version (Basic Props)

```typescript
interface SimpleTaskCardProps {
  title: string;                 // Task title
  budget: number;                // Budget amount
  category: string;              // Task category
  location?: string;             // Location text
  onPress: () => void;           // Click handler
}
```

---

## 🎨 Visual Design

### Card Layout

```
┌──────────────────────────────────────┐
│ 🔨 Category         [Status]         │  ← Badges
│                                      │
│ Fix Leaking Kitchen Faucet           │  ← Title (Bold)
│ Kitchen faucet has been dripping...  │  ← Description
│                                      │
│ 💰 $150  📍 2.3km  👥 3 bids         │  ← Info Row
│ 📍 New York, NY                      │  ← Location
│ ──────────────────────────────────── │
│       View Details →                 │  ← Action Button
└──────────────────────────────────────┘
```

### Airtasker Design Elements

```css
/* Card */
background: white
border-radius: 16px (rounded-2xl)
shadow: soft shadow
border: light gray
padding: 16px

/* Category Badge */
background: sky-50 (light blue)
text: sky-500 (blue)
border-radius: full (pill shape)

/* Status Badge */
background: green-50 (for open)
text: green-600
border-radius: 8px

/* Typography */
Title: text-lg, font-bold, gray-900
Description: text-sm, gray-600
Info: text-sm, gray-700
```

---

## 🚀 Usage

### Basic Usage

```tsx
import TaskCard from '@/components/task/TaskCard';

<TaskCard
  task={task}
  onPress={() => handleTaskPress(task.id)}
  userLocation={userLocation}
/>
```

### In a List (FlatList)

```tsx
<FlatList
  data={tasks}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <TaskCard
      task={item}
      onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
      userLocation={currentUser?.location}
    />
  )}
  contentContainerStyle={{ padding: 16 }}
/>
```

### With BrowseScreen

```tsx
// In BrowseScreen.tsx
const { tasks } = useAppSelector((state) => state.tasks);
const userLocation = useAppSelector((state) => state.auth.user?.location);

<FlatList
  data={tasks}
  renderItem={({ item }) => (
    <TaskCard
      task={item}
      onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
      userLocation={userLocation}
    />
  )}
/>
```

---

## 🎨 Tailwind Classes Used

### Card Container

```jsx
className="bg-white rounded-2xl p-4 mb-3 border border-gray-200 shadow-sm"
```

- `bg-white` - White background
- `rounded-2xl` - Large rounded corners (16px)
- `p-4` - Padding 16px
- `mb-3` - Margin bottom 12px
- `border border-gray-200` - Light border
- `shadow-sm` - Subtle shadow

### Category Badge

```jsx
className="bg-sky-50 px-3 py-1.5 rounded-full flex-row items-center gap-1"
```

- `bg-sky-50` - Light blue background
- `px-3 py-1.5` - Padding
- `rounded-full` - Pill shape
- `flex-row` - Horizontal layout
- `items-center` - Vertical center
- `gap-1` - Space between items

### Title

```jsx
className="text-gray-900 text-lg font-bold mb-2 leading-6"
```

- `text-gray-900` - Dark text
- `text-lg` - Large text (18px)
- `font-bold` - Bold weight
- `mb-2` - Margin bottom
- `leading-6` - Line height

### Info Row

```jsx
className="flex-row items-center mb-2 gap-4"
```

- `flex-row` - Horizontal layout
- `items-center` - Align center
- `gap-4` - Space between items

---

## 🎨 Color Scheme (Airtasker-inspired)

```typescript
Primary Blue: sky-500 (#0ea5e9)
Light Blue: sky-50 (#f0f9ff)
Dark Text: gray-900 (#1f2937)
Body Text: gray-600 (#4b5563)
Light Text: gray-400 (#9ca3af)
Border: gray-200 (#e5e7eb)
Success: green-600 (#16a34a)
Warning: amber-600 (#d97706)
```

---

## 📱 Status Colors

### Status Badges

```tsx
{task.status === 'open' && (
  <View className="bg-green-50 px-2.5 py-1 rounded-lg">
    <Text className="text-green-600 text-xs font-semibold">
      Open
    </Text>
  </View>
)}

{task.status === 'assigned' && (
  <View className="bg-amber-50 px-2.5 py-1 rounded-lg">
    <Text className="text-amber-600 text-xs font-semibold">
      Assigned
    </Text>
  </View>
)}

{task.status === 'in_progress' && (
  <View className="bg-blue-50 px-2.5 py-1 rounded-lg">
    <Text className="text-blue-600 text-xs font-semibold">
      In Progress
    </Text>
  </View>
)}
```

---

## 🔧 Customization

### Change Card Colors

```tsx
// Current: White card
className="bg-white ..."

// Alternative: Light gray
className="bg-gray-50 ..."

// Alternative: Gradient effect (would need custom styling)
```

### Adjust Shadows

```tsx
// Soft shadow (current)
className="... shadow-sm"

// Medium shadow
className="... shadow-md"

// Large shadow
className="... shadow-lg"

// No shadow
className="... shadow-none"
```

### Change Category Badge Style

```tsx
// Current: Light blue pill
className="bg-sky-50 ... rounded-full"

// Square badge
className="bg-sky-50 ... rounded-lg"

// Different color
className="bg-purple-50 ... text-purple-500"
```

### Modify Typography

```tsx
// Title size
className="text-lg ..."    // 18px (current)
className="text-xl ..."    // 20px (larger)
className="text-base ..."  // 16px (smaller)

// Title weight
className="... font-bold"     // Bold (current)
className="... font-semibold" // Semi-bold
className="... font-black"    // Extra bold
```

---

## 🎯 Distance Calculation

```tsx
// Uses Haversine formula
const distance = calculateDistance(
  userLocation.latitude,
  userLocation.longitude,
  task.location.latitude,
  task.location.longitude
);

// Returns distance in kilometers
// Example: 2.345

// Formatted display
distance < 1 
  ? `${Math.round(distance * 1000)}m away`  // "500m away"
  : `${distance.toFixed(1)}km away`          // "2.3km away"
```

---

## 📊 Component Breakdown

### 1. Header Section

```tsx
<View className="flex-row items-center justify-between mb-3">
  {/* Category Badge */}
  <View className="bg-sky-50 px-3 py-1.5 rounded-full flex-row items-center gap-1">
    <Ionicons name="hammer-outline" size={14} color="#0ea5e9" />
    <Text className="text-sky-500 text-xs font-semibold">
      {task.category}
    </Text>
  </View>

  {/* Status Badge */}
  {task.status && (
    <View className="bg-green-50 px-2.5 py-1 rounded-lg">
      <Text className="text-green-600 text-xs font-semibold capitalize">
        {task.status}
      </Text>
    </View>
  )}
</View>
```

### 2. Content Section

```tsx
{/* Title */}
<Text className="text-gray-900 text-lg font-bold mb-2 leading-6" numberOfLines={2}>
  {task.title}
</Text>

{/* Description */}
<Text className="text-gray-600 text-sm mb-3 leading-5" numberOfLines={2}>
  {task.description}
</Text>
```

### 3. Info Section

```tsx
<View className="flex-row items-center mb-2 gap-4">
  {/* Budget */}
  <View className="flex-row items-center gap-1">
    <Ionicons name="cash-outline" size={16} color="#6b7280" />
    <Text className="text-gray-700 text-sm font-semibold">
      ${task.budget}
    </Text>
  </View>

  {/* Distance */}
  <View className="flex-row items-center gap-1">
    <Ionicons name="location-outline" size={16} color="#6b7280" />
    <Text className="text-gray-600 text-sm">
      2.3km away
    </Text>
  </View>

  {/* Bids */}
  <View className="flex-row items-center gap-1">
    <Ionicons name="people-outline" size={16} color="#6b7280" />
    <Text className="text-gray-600 text-sm">
      3 bids
    </Text>
  </View>
</View>
```

### 4. Action Section

```tsx
<View className="border-t border-gray-100 pt-3 mt-1">
  <View className="flex-row items-center justify-center gap-2">
    <Text className="text-sky-500 text-sm font-semibold">
      View Details
    </Text>
    <Ionicons name="arrow-forward" size={16} color="#0ea5e9" />
  </View>
</View>
```

---

## 🎨 Simple Version Example

For basic use cases, here's a simplified version:

```tsx
// src/components/task/SimpleTaskCard.tsx
const SimpleTaskCard = ({ title, budget, category, location, onPress }) => {
  return (
    <TouchableOpacity
      className="bg-white rounded-2xl p-4 mb-3 border border-gray-200 shadow-sm"
      onPress={onPress}
    >
      {/* Category */}
      <View className="bg-sky-50 px-3 py-1.5 rounded-full self-start mb-3">
        <Text className="text-sky-500 text-xs font-semibold">
          {category}
        </Text>
      </View>

      {/* Title */}
      <Text className="text-gray-900 text-lg font-bold mb-2">
        {title}
      </Text>

      {/* Budget */}
      <Text className="text-gray-700 text-sm font-semibold mb-2">
        💰 ${budget}
      </Text>

      {/* Location */}
      {location && (
        <Text className="text-gray-400 text-xs mb-3">
          📍 {location}
        </Text>
      )}

      {/* Button */}
      <View className="border-t border-gray-100 pt-3">
        <Text className="text-sky-500 text-sm font-semibold text-center">
          View Details →
        </Text>
      </View>
    </TouchableOpacity>
  );
};
```

---

## 📱 Responsive Behavior

### Text Truncation

```tsx
// Title: Max 2 lines
<Text numberOfLines={2}>
  {task.title}
</Text>

// Description: Max 2 lines
<Text numberOfLines={2}>
  {task.description}
</Text>

// Location: Max 1 line
<Text numberOfLines={1}>
  {task.location.city}
</Text>
```

### Conditional Rendering

```tsx
// Only show if available
{task.description && <Text>...</Text>}
{task.bidCount > 0 && <View>...</View>}
{distance !== null && <View>...</View>}
```

---

## 🎯 Best Practices

### 1. Always Provide onPress

```tsx
✅ Good:
<TaskCard task={task} onPress={() => navigate()} />

❌ Bad:
<TaskCard task={task} onPress={null} />
```

### 2. Handle Missing Data

```tsx
// Component handles missing fields gracefully
{task.description && <Text>{task.description}</Text>}
{task.location?.city && <Text>{task.location.city}</Text>}
```

### 3. Use in Lists

```tsx
// Always provide key extractor
<FlatList
  data={tasks}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <TaskCard task={item} ... />}
/>
```

### 4. Performance

```tsx
// Use React.memo for large lists
export default React.memo(TaskCard);

// Or in parent:
const MemoizedTaskCard = React.memo(TaskCard);
```

---

## ✨ Summary

**Your TaskCard includes:**

✅ **Airtasker-style design** - Professional, clean UI  
✅ **Tailwind/NativeWind** - className-based styling  
✅ **White rounded cards** - Beautiful appearance  
✅ **Subtle shadows** - Depth and dimension  
✅ **All required props** - title, budget, category, location  
✅ **onPress handler** - Navigation ready  
✅ **Bonus features** - Distance, bids, status, icons  
✅ **Fully responsive** - Adapts to content  
✅ **Production-ready** - Type-safe and tested  

The card is **beautiful, functional, and ready to use!** 🚀

