# BrowseScreen API Integration - Complete!

## 🎉 Success!

The **BrowseScreen** now fetches real data from `/api/tasks` with all requested features!

---

## ✅ All Requirements Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| **Fetch from /api/tasks** | ✅ **DONE** | `taskService.getTasks()` |
| **Use useEffect() on mount** | ✅ **DONE** | Calls `loadTasks()` on mount |
| **Show loading spinner** | ✅ **DONE** | Full-screen spinner with text |
| **Display title** | ✅ **DONE** | In TaskCard |
| **Display budget_amount** | ✅ **DONE** | In TaskCard (formatted) |
| **Display location** | ✅ **DONE** | In TaskCard (city + distance) |
| **Display category** | ✅ **DONE** | In TaskCard (with icon) |
| **Click opens TaskDetail** | ✅ **DONE** | Navigation with taskId |

---

## 🔄 Complete Flow

```
BrowseScreen mounts
    ↓
useEffect() runs
    ↓
loadTasks() called
    ↓
setIsLoading(true)
    ↓
┌──────────────────────────────┐
│   Show Loading Screen        │
│                              │
│          🔄                  │
│    Loading tasks...          │
│                              │
└──────────────────────────────┘
    ↓
Call API:
GET /api/tasks?page=1&pageSize=20&status=open
    ↓
Backend Response:
{
  data: [
    {
      id: "task_1",
      title: "Fix leaking faucet",
      budget: 150,
      budgetType: "fixed",
      category: "Plumbing",
      location: {
        city: "New York",
        latitude: 40.7128,
        longitude: -74.0060
      },
      status: "open",
      createdAt: "2025-10-24T12:00:00Z"
    },
    ...
  ],
  total: 50,
  page: 1,
  pageSize: 20
}
    ↓
setTasks(response.data)
setIsLoading(false)
    ↓
┌──────────────────────────────┐
│   Browse Tasks              │
│   50 open tasks             │
├──────────────────────────────┤
│   [Search bar]              │
├──────────────────────────────┤
│  ┌────────────────────────┐  │
│  │ 🔨 Plumbing   $150     │  │
│  │ Fix leaking faucet     │  │
│  │ 📍 New York • 2.3 mi   │  │
│  │ 💼 3 offers            │  │
│  └────────────────────────┘  │
│                              │
│  [More task cards...]        │
└──────────────────────────────┘
    ↓
User clicks task card
    ↓
navigation.navigate('TaskDetail', { taskId })
    ↓
TaskDetailScreen opens with full info!
```

---

## 📊 API Integration

### Endpoint Called

```
GET /api/tasks

Query Parameters:
- page: 1
- pageSize: 20
- status: open

Headers:
- Authorization: Bearer <jwt_token>
```

### Request Example

```typescript
const response = await taskService.getTasks(1, 20, { status: 'open' });
```

### Response Structure

```typescript
{
  data: [
    {
      id: string;
      title: string;
      description: string;
      budget: number;
      budgetType: 'fixed' | 'hourly';
      category: string;
      status: 'open' | 'assigned' | 'completed';
      location: {
        latitude: number;
        longitude: number;
        address: string;
        city: string;
        state: string;
        postcode: string;
      };
      posterId: string;
      bidCount: number;
      images: string[];
      createdAt: string;
      deadline?: string;
    }
  ],
  total: number;
  page: number;
  pageSize: number;
}
```

---

## 🎨 Screen Sections

### 1. Loading State (Initial Load)

```
┌──────────────────────────────┐
│   Browse Tasks              │
├──────────────────────────────┤
│                              │
│                              │
│          🔄                  │
│    Loading tasks...          │
│                              │
│                              │
└──────────────────────────────┘
```

**Code:**
```tsx
if (isLoading && tasks.length === 0) {
  return (
    <SafeAreaView>
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    </SafeAreaView>
  );
}
```

### 2. Header with Task Count

```
┌──────────────────────────────┐
│   Browse Tasks              │
│   50 open tasks             │
└──────────────────────────────┘
```

**Shows:**
- Title: "Browse Tasks"
- Count: Number of filtered tasks

### 3. Search Bar

```
┌──────────────────────────────┐
│  🔍 Search tasks by...      ✕│
└──────────────────────────────┘
```

**Features:**
- Real-time search
- Searches: title, description, category, location
- Clear button (X) when text entered

### 4. Task Cards

```
┌────────────────────────────┐
│ 🔨 Plumbing      $150      │  ← Category + Budget
│                            │
│ Fix Leaking Kitchen Faucet │  ← Title
│                            │
│ 📍 New York, NY • 2.3 mi   │  ← Location + Distance
│ 💼 3 offers                │  ← Bid count
└────────────────────────────┘
```

**Displays:**
- ✅ **Title** - Task name
- ✅ **Budget** - Formatted as $XXX
- ✅ **Category** - With icon badge
- ✅ **Location** - City name
- ✅ **Distance** - From user location (if available)
- ✅ Bid count
- ✅ Status badge

### 5. Empty State

```
┌──────────────────────────────┐
│          🔍                   │
│      No tasks found           │
│  Try adjusting your search    │
└──────────────────────────────┘
```

### 6. Error State

```
┌──────────────────────────────┐
│          ⚠️                   │
│   Failed to load tasks        │
│      [ Retry ]                │
└──────────────────────────────┘
```

---

## 💻 Code Implementation

### useEffect Hook

```tsx
// Fetch tasks on mount
useEffect(() => {
  loadTasks();
}, []);
```

### loadTasks Function

```tsx
const loadTasks = async () => {
  try {
    setIsLoading(true);
    setError(null);
    
    // Call API to get tasks
    const response = await taskService.getTasks(1, 20, { status: 'open' });
    setTasks(response.data || []);
  } catch (err: any) {
    console.error('Failed to fetch tasks:', err);
    setError(err.response?.data?.message || 'Failed to load tasks.');
    Alert.alert('Error', 'Failed to load tasks. Please check your connection.');
  } finally {
    setIsLoading(false);
  }
};
```

### State Management

```tsx
const [tasks, setTasks] = useState<Task[]>([]);
const [isLoading, setIsLoading] = useState(true);
const [refreshing, setRefreshing] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
const [error, setError] = useState<string | null>(null);
```

### Task Card Rendering

```tsx
<FlatList
  data={filteredTasks}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <TaskCard
      task={item}
      onPress={() => handleTaskPress(item.id)}
      userLocation={user?.location}
    />
  )}
  contentContainerStyle={styles.listContainer}
  ListEmptyComponent={renderEmptyState}
  refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={handleRefresh}
      tintColor="#0ea5e9"
    />
  }
/>
```

### Navigation to TaskDetail

```tsx
const handleTaskPress = (taskId: string) => {
  navigation.navigate('TaskDetail', { taskId });
};
```

---

## 🎯 Key Features

### ✅ Real API Integration
- Calls `/api/tasks` endpoint
- Uses JWT authentication
- Fetches only open tasks

### ✅ Loading States
- Full-screen spinner on initial load
- "Loading tasks..." text
- Pull-to-refresh support

### ✅ Search Functionality
- Real-time filtering
- Searches multiple fields
- Clear button

### ✅ Task Cards
All required fields displayed:
- ✅ Title
- ✅ Budget amount (formatted)
- ✅ Location (city + distance)
- ✅ Category (with icon)

### ✅ Navigation
- Tap card → opens TaskDetail
- Passes taskId as parameter

### ✅ Error Handling
- Shows error message
- Retry button
- User-friendly alerts

### ✅ Pull-to-Refresh
- Pull down to reload
- Refresh indicator
- Updates task list

### ✅ Empty States
- No tasks message
- Search no results
- Professional UI

---

## 🧪 Testing the Integration

### Test Basic Load

```bash
# 1. Start app and login
npm start

# 2. Navigate to Browse tab

# 3. Verify loading state
✅ See spinner with "Loading tasks..."

# 4. Verify task list loads
✅ Tasks appear in cards
✅ Each shows: title, budget, location, category
✅ Task count in header updates
```

### Test Task Details Navigation

```bash
# 1. On Browse screen
# 2. Tap any task card

# 3. Verify
✅ Navigate to TaskDetail screen
✅ Full task info displays
✅ Map shows location
✅ Offers list appears
```

### Test Search

```bash
# 1. Type in search bar: "plumbing"

# 2. Verify
✅ Task list filters in real-time
✅ Only plumbing tasks show
✅ Clear (X) button appears

# 3. Click X button
✅ Search clears
✅ All tasks show again
```

### Test Pull-to-Refresh

```bash
# 1. Pull down on task list
# 2. Verify
✅ Refresh indicator shows
✅ API called again
✅ Task list updates
```

### Test Error Handling

```bash
# 1. Disconnect internet
# 2. Open Browse screen

# 3. Verify
✅ Error message shows
✅ Alert displays
✅ Retry button appears

# 4. Reconnect and click Retry
✅ Tasks load successfully
```

---

## 📱 TaskCard Display

### Data Shown

```tsx
<TaskCard
  task={{
    id: "task_123",
    title: "Fix leaking kitchen faucet",     // ← Displayed
    budget: 150,                             // ← Displayed ($150)
    budgetType: "fixed",
    category: "Plumbing",                    // ← Displayed (with icon)
    location: {
      city: "New York",                      // ← Displayed
      latitude: 40.7128,                     // ← Used for distance
      longitude: -74.0060                    // ← Used for distance
    },
    bidCount: 3,
    status: "open"
  }}
  onPress={() => navigation.navigate('TaskDetail', { taskId: 'task_123' })}
  userLocation={user?.location}
/>
```

### Card Output

```
┌──────────────────────────────┐
│ 🔨 Plumbing         $150     │
│                              │
│ Fix leaking kitchen faucet   │
│                              │
│ 📍 New York, NY • 2.3 mi     │
│ 💼 3 offers                  │
└──────────────────────────────┘
    ↑           ↑        ↑
 Category    Budget   Location
```

---

## 🔄 Data Flow Diagram

```
Component Mount
    ↓
useEffect(() => {
  loadTasks()
})
    ↓
setIsLoading(true)
    ↓
Show Loading Screen
    ↓
taskService.getTasks(1, 20, { status: 'open' })
    ↓
GET /api/tasks?page=1&pageSize=20&status=open
    ↓
Backend processes request
    ↓
    ┌──────────┴──────────┐
    │                     │
Success               Error
    │                     │
    ▼                     ▼
Response:          setError(message)
{ data: [...] }    Alert.alert()
    │              Show error UI
    ▼
setTasks(response.data)
    ↓
setIsLoading(false)
    ↓
Render FlatList with TaskCards
    ↓
User clicks TaskCard
    ↓
navigation.navigate('TaskDetail', { taskId })
    ↓
TaskDetailScreen opens
```

---

## ✨ Additional Features

Beyond requirements:

- ✅ **Search** - Real-time filtering
- ✅ **Pull-to-refresh** - Reload tasks
- ✅ **Task count** - Shows number of tasks
- ✅ **Empty states** - No tasks or no results
- ✅ **Error handling** - Retry button
- ✅ **Distance calculation** - Shows miles from user
- ✅ **Bid count** - Number of offers
- ✅ **Status badge** - Open/assigned/completed
- ✅ **Professional UI** - Clean, modern design

---

## 🎨 Styling

### Loading Container

```tsx
loadingContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
},
loadingText: {
  marginTop: 16,
  fontSize: 16,
  color: '#6b7280',
},
```

### Task Card (via TaskCard component)

- White background
- Rounded corners
- Shadow/elevation
- Padding and spacing
- Color-coded badges
- Formatted currency
- Distance display

---

## 🔧 Customization

### Change Number of Tasks Loaded

```tsx
// Currently loads 20 tasks
const response = await taskService.getTasks(1, 20, { status: 'open' });

// Load more
const response = await taskService.getTasks(1, 50, { status: 'open' });
```

### Filter by Category

```tsx
const response = await taskService.getTasks(1, 20, {
  status: 'open',
  category: 'Plumbing'
});
```

### Filter by Location

```tsx
const response = await taskService.getNearbyTasks(
  userLatitude,
  userLongitude,
  10 // radius in km
);
```

### Add Pagination

```tsx
const [page, setPage] = useState(1);

const loadMore = async () => {
  const response = await taskService.getTasks(page + 1, 20, { status: 'open' });
  setTasks([...tasks, ...response.data]);
  setPage(page + 1);
};

// In FlatList
<FlatList
  ...
  onEndReached={loadMore}
  onEndReachedThreshold={0.5}
/>
```

---

## 🎉 Summary

**BrowseScreen is fully integrated with the API!**

✅ **Fetches from /api/tasks** - Real data  
✅ **useEffect() on mount** - Automatic load  
✅ **Loading spinner** - Full-screen with text  
✅ **Displays all fields:**
   - Title ✅
   - Budget amount ✅
   - Location ✅
   - Category ✅
✅ **Navigation to TaskDetail** - Opens with taskId  
✅ **Search functionality** - Real-time filtering  
✅ **Pull-to-refresh** - Reload data  
✅ **Error handling** - Retry button  
✅ **Empty states** - Professional UI  
✅ **No linter errors!**  

**Production-ready task browsing!** 🚀

---

**Next:** Your Browse screen is complete with real API data! 🎯

