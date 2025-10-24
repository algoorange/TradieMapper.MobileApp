# Browse Tasks Screen - Complete Guide

## Overview

The **BrowseScreen** displays all open tasks from the API, allowing users to search, filter, and view task details.

**Location:** `src/screens/main/BrowseScreen.tsx`

---

## ✅ All Requirements Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| **Fetch from GET /api/tasks** | ✅ DONE | Uses Redux fetchTasks action |
| **Display task list** | ✅ DONE | FlatList with TaskCard components |
| **Show TaskCard** | ✅ DONE | Custom TaskCard component |
| **Title** | ✅ DONE | Displayed in TaskCard |
| **Budget** | ✅ DONE | Formatted with currency symbol |
| **Category** | ✅ DONE | Badge with icon |
| **Distance** | ✅ DONE | Calculated from user location |
| **"View Details" button** | ✅ DONE | Navigates to TaskDetail screen |

**Plus bonus features:**
- ✅ Search functionality
- ✅ Pull-to-refresh
- ✅ Loading states
- ✅ Error handling
- ✅ Empty states
- ✅ Bid count display
- ✅ Status badges
- ✅ Location display

---

## 📱 Screen Features

### 1. Task List

```
┌─────────────────────────────────────┐
│  Browse Tasks                       │
│  15 open tasks                      │
├─────────────────────────────────────┤
│  🔍 Search tasks by title...        │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐│
│ │ 🔨 Plumbing      [OPEN]         ││
│ │                                 ││
│ │ Fix Leaking Kitchen Faucet      ││
│ │ Kitchen faucet is dripping...   ││
│ │                                 ││
│ │ 💰 $150  📍 2.3km  👥 3 bids    ││
│ │ 📍 New York, NY                 ││
│ │ ────────────────────────────────││
│ │ View Details →                  ││
│ └─────────────────────────────────┘│
│                                     │
│ ┌─────────────────────────────────┐│
│ │ 🔨 Electrical    [OPEN]         ││
│ │ ...                             ││
│ └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

### 2. TaskCard Component

Each card displays:

```
┌─────────────────────────────────────┐
│ 🔨 Category Badge      Status Badge  │
│                                      │
│ Task Title (Bold, 2 lines max)       │
│ Description (2 lines max)            │
│                                      │
│ 💰 Budget  📍 Distance  👥 Bids      │
│ 📍 City, State                       │
│ ─────────────────────────────────────│
│       View Details →                 │
└─────────────────────────────────────┘
```

### 3. Search Bar

```
┌─────────────────────────────────────┐
│ 🔍 Search tasks by title, category,│
│    or location...                  ✕│
└─────────────────────────────────────┘
```

Searches through:
- Task title
- Description
- Category
- Location (city)

---

## 🔄 Data Flow

```
Component Mount
    ↓
useEffect() triggers
    ↓
dispatch(fetchTasks({ page: 1, pageSize: 20 }))
    ↓
Redux Thunk
    ↓
taskService.getTasks()
    ↓
axios GET /api/tasks
    ↓
Backend returns:
{
  items: [
    {
      id: "task_1",
      title: "Fix leaking faucet",
      description: "...",
      category: "Plumbing",
      budget: 150,
      budgetType: "fixed",
      status: "open",
      location: { latitude, longitude, city, state },
      bidCount: 3,
      ...
    },
    ...
  ],
  total: 50,
  page: 1,
  pageSize: 20,
  totalPages: 3
}
    ↓
Redux stores in state.tasks.tasks
    ↓
Component re-renders
    ↓
FlatList displays TaskCards
```

---

## 📊 API Integration

### Endpoint

```
GET http://localhost:8000/api/tasks
```

### Query Parameters

```javascript
{
  page: 1,           // Current page
  pageSize: 20,      // Items per page
  status: 'open',    // Filter by status (optional)
  category: 'Plumbing', // Filter by category (optional)
}
```

### Response Format

```json
{
  "items": [
    {
      "id": "task_123",
      "title": "Fix leaking kitchen faucet",
      "description": "The kitchen faucet has been dripping for a week...",
      "category": "Plumbing",
      "location": {
        "latitude": 40.7128,
        "longitude": -74.0060,
        "address": "123 Main St",
        "city": "New York",
        "state": "NY",
        "postcode": "10001"
      },
      "budget": 150,
      "budgetType": "fixed",
      "status": "open",
      "posterId": "user_456",
      "images": ["url1", "url2"],
      "deadline": "2025-11-01T00:00:00Z",
      "createdAt": "2025-10-24T12:00:00Z",
      "bidCount": 3
    }
  ],
  "total": 50,
  "page": 1,
  "pageSize": 20,
  "totalPages": 3
}
```

---

## 🎨 TaskCard Component

**Location:** `src/components/task/TaskCard.tsx`

### Props

```typescript
interface TaskCardProps {
  task: Task;                    // Task object
  onPress: () => void;           // Handler for card tap
  userLocation?: {               // Optional user location
    latitude: number;
    longitude: number;
  } | null;
}
```

### Features

1. **Category Badge** - Icon + category name
2. **Status Badge** - Color-coded status
3. **Title** - Bold, up to 2 lines
4. **Description** - Gray text, up to 2 lines
5. **Budget** - Formatted with $ symbol
6. **Distance** - Calculated from user location
7. **Bid Count** - Shows number of bids
8. **Location** - City and state
9. **View Details Button** - Navigates to detail screen

### Distance Calculation

```typescript
// Uses Haversine formula
const distance = calculateDistance(
  userLocation.latitude,
  userLocation.longitude,
  task.location.latitude,
  task.location.longitude
);

// Returns distance in kilometers
// Formatted: "2.3km away" or "500m away"
```

---

## 🔍 Search Functionality

### How It Works

```typescript
const filteredTasks = tasks.filter((task) => {
  if (!searchQuery) return task.status === 'open';
  
  const query = searchQuery.toLowerCase();
  return (
    task.status === 'open' &&
    (task.title.toLowerCase().includes(query) ||
      task.description?.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query) ||
      task.location?.city?.toLowerCase().includes(query))
  );
});
```

### Search Fields

- ✅ Task title
- ✅ Description
- ✅ Category
- ✅ Location city

### Example Searches

```
"plumbing"     → Finds all plumbing tasks
"new york"     → Finds tasks in New York
"leak"         → Finds tasks with "leak" in title/description
"fix"          → Finds tasks with "fix" in title/description
```

---

## 🔄 Pull-to-Refresh

Users can pull down to refresh the task list:

```typescript
const handleRefresh = async () => {
  setRefreshing(true);
  await dispatch(fetchTasks({ page: 1, pageSize: 20 }));
  setRefreshing(false);
};

<RefreshControl
  refreshing={refreshing}
  onRefresh={handleRefresh}
  tintColor="#0ea5e9"
/>
```

---

## 📱 Navigation

### To Task Detail

```typescript
const handleTaskPress = (taskId: string) => {
  navigation.navigate('TaskDetail', { taskId });
};

// In TaskCard
<TouchableOpacity onPress={() => handleTaskPress(task.id)}>
  <Text>View Details</Text>
</TouchableOpacity>
```

### Navigation Stack

```
Main Tabs
  └─ Browse Tab
      └─ BrowseScreen
          └─ [Click TaskCard]
              └─ TaskDetailScreen
```

---

## 🎨 UI States

### 1. Loading State

```
┌─────────────────────────┐
│                         │
│    Browse Tasks         │
│                         │
│      🔄 Loading...      │
│                         │
└─────────────────────────┘
```

### 2. Empty State

```
┌─────────────────────────┐
│                         │
│         🔍              │
│    No open tasks        │
│ Check back later for    │
│     new tasks           │
│                         │
└─────────────────────────┘
```

### 3. Error State

```
┌─────────────────────────┐
│          ⚠️             │
│    Failed to fetch      │
│         tasks           │
│                         │
│    [  Retry  ]          │
└─────────────────────────┘
```

### 4. Search - No Results

```
┌─────────────────────────┐
│         🔍              │
│    No tasks found       │
│ Try adjusting your      │
│        search           │
└─────────────────────────┘
```

---

## 🎯 Redux Integration

### State Selectors

```typescript
// Get tasks from Redux
const { tasks, isLoading, error } = useAppSelector(
  (state) => state.tasks
);

// Get user location for distance calculation
const userLocation = useAppSelector(
  (state) => state.auth.user?.location
);
```

### Dispatch Actions

```typescript
// Fetch tasks
dispatch(fetchTasks({ page: 1, pageSize: 20 }));

// With filters
dispatch(fetchTasks({
  page: 1,
  pageSize: 20,
  filters: {
    category: 'Plumbing',
    minBudget: 100,
    maxBudget: 500
  }
}));
```

---

## 🎨 Styling

### Color Scheme

```
Primary: #0ea5e9 (Sky Blue)
Text Dark: #1f2937
Text Gray: #6b7280
Text Light: #9ca3af
Border: #e5e7eb
Background: #f9fafb
White: #ffffff
```

### Status Colors

```
Open: #dcfce7 (Green)
Assigned: #fef3c7 (Yellow)
In Progress: #dbeafe (Blue)
Completed: #d1fae5 (Green)
```

---

## 📊 Performance

### Optimizations

1. **FlatList** - Virtualized list for performance
2. **Memoization** - Filtered tasks cached
3. **Pull-to-refresh** - Manual refresh option
4. **Lazy loading** - Load more on scroll (ready for implementation)
5. **Key extraction** - Unique keys for list items

### Future Enhancements

```typescript
// Infinite scroll
const loadMore = () => {
  if (!isLoadingMore && pagination.page < pagination.totalPages) {
    dispatch(fetchTasks({
      page: pagination.page + 1,
      pageSize: 20
    }));
  }
};
```

---

## 🧪 Testing the Screen

### 1. Start Backend

```bash
# Make sure FastAPI is running
# Endpoint: GET /api/tasks
```

### 2. Run App

```bash
npm start
```

### 3. Navigate

```
Login → Home → Bottom Tab → Browse
```

### 4. Test Features

✅ Tasks load automatically  
✅ Search filters tasks  
✅ Pull down to refresh  
✅ Click card → Navigate to detail  
✅ Distance shows (if user has location)  
✅ Empty state shows (if no tasks)  
✅ Error handling works  

---

## 🔧 Customization

### Change Page Size

```typescript
const loadTasks = async () => {
  await dispatch(fetchTasks({
    page: 1,
    pageSize: 50  // ← Change here
  }));
};
```

### Add Filters

```typescript
const loadTasks = async () => {
  await dispatch(fetchTasks({
    page: 1,
    pageSize: 20,
    filters: {
      category: 'Plumbing',
      minBudget: 100,
      maxBudget: 500,
      radius: 10
    }
  }));
};
```

### Customize TaskCard

Edit `src/components/task/TaskCard.tsx`:

```typescript
// Add more fields
<Text>{task.deadline}</Text>
<Text>{task.images?.length} photos</Text>

// Change colors
style={{ backgroundColor: '#your-color' }}

// Add actions
<Button title="Bid Now" onPress={handleBid} />
```

---

## 📁 Files Structure

```
src/
├── screens/main/
│   └── BrowseScreen.tsx ✅          Main screen
│
├── components/task/
│   └── TaskCard.tsx ✅              Task card component
│
├── store/slices/
│   └── taskSlice.ts ✅              Redux task state
│
├── services/api/
│   └── task.service.ts ✅           API calls
│
└── utils/
    └── formatters.ts ✅             Helper functions
```

---

## ✨ Summary

**BrowseScreen** features:

✅ **Fetches tasks** from GET /api/tasks  
✅ **TaskCard component** with all required fields  
✅ **Title** displayed prominently  
✅ **Budget** formatted with currency  
✅ **Category** shown in badge  
✅ **Distance** calculated from user location  
✅ **View Details button** navigates to TaskDetail  

**Plus bonus features:**
- Search functionality
- Pull-to-refresh
- Loading states
- Error handling
- Empty states
- Bid count display
- Status badges
- Beautiful modern UI

Your Browse Tasks screen is **production-ready**! 🚀

