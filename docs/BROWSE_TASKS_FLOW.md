# Browse Tasks - Complete Flow Diagram

## 🔄 Complete User Journey

```
User Opens App
    ↓
Logs In
    ↓
Main Tabs Appear
    ↓
Clicks "Browse" Tab
    ↓
┌───────────────────────────────────┐
│     BrowseScreen Mounts           │
└───────────┬───────────────────────┘
            │
            ▼
    useEffect() Triggers
            │
            ▼
    dispatch(fetchTasks({
      page: 1,
      pageSize: 20
    }))
            │
            ▼
┌───────────────────────────────────┐
│   Redux Thunk (taskSlice.ts)     │
│   - Sets isLoading = true         │
│   - Calls taskService.getTasks()  │
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│   API Service (task.service.ts)  │
│   - axios.get('/api/tasks')       │
└───────────┬───────────────────────┘
            │
            ▼
    HTTP Request
    GET http://localhost:8000/api/tasks
    ?page=1&pageSize=20
            │
            ▼
┌───────────────────────────────────┐
│      Backend (FastAPI)            │
│   - Query database                │
│   - Filter open tasks             │
│   - Return paginated result       │
└───────────┬───────────────────────┘
            │
            ▼
    Response:
    {
      items: [
        {
          id: "task_1",
          title: "Fix leak",
          category: "Plumbing",
          budget: 150,
          location: {...},
          bidCount: 3
        },
        ...
      ],
      total: 50,
      page: 1
    }
            │
            ▼
┌───────────────────────────────────┐
│   Redux State Update              │
│   - state.tasks.tasks = items     │
│   - state.tasks.isLoading = false │
│   - state.tasks.pagination = {...}│
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│   Component Re-renders            │
│   - FlatList receives tasks array │
│   - Maps each task to TaskCard    │
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│   Screen Displays                 │
│                                   │
│   Browse Tasks                    │
│   15 open tasks                   │
│   ─────────────────               │
│   🔍 Search...                    │
│   ─────────────────               │
│   [TaskCard 1]                    │
│   [TaskCard 2]                    │
│   [TaskCard 3]                    │
│   ...                             │
└───────────────────────────────────┘
            │
            │ User clicks TaskCard
            ▼
    handleTaskPress(taskId)
            │
            ▼
    navigation.navigate('TaskDetail', {
      taskId: 'task_1'
    })
            │
            ▼
┌───────────────────────────────────┐
│   TaskDetail Screen               │
│   (Shows full task details)       │
└───────────────────────────────────┘
```

---

## 🎨 TaskCard Rendering

```
For Each Task in tasks:
    │
    ▼
┌─────────────────────────────────────┐
│  TaskCard Component                 │
├─────────────────────────────────────┤
│  Props:                             │
│  - task: {                          │
│      id, title, category, budget,   │
│      location, bidCount, ...        │
│    }                                │
│  - onPress: () => navigate()        │
│  - userLocation: { lat, lng }       │
└────────────┬────────────────────────┘
             │
             ▼
┌────────────────────────────────────────┐
│  Calculate Distance (if user location) │
│                                        │
│  distance = calculateDistance(         │
│    userLocation.lat,                   │
│    userLocation.lng,                   │
│    task.location.lat,                  │
│    task.location.lng                   │
│  )                                     │
│                                        │
│  // Returns: 2.345 km                 │
└────────────┬───────────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Render Card UI                  │
│                                  │
│  ┌────────────────────────────┐ │
│  │ 🔨 Category    [Status]    │ │
│  │                            │ │
│  │ Task Title (Bold)          │ │
│  │ Description (gray)         │ │
│  │                            │ │
│  │ 💰 $150  📍 2.3km  👥 3    │ │
│  │ 📍 New York, NY            │ │
│  │ ────────────────────────── │ │
│  │    View Details →          │ │
│  └────────────────────────────┘ │
└──────────────────────────────────┘
```

---

## 🔍 Search Flow

```
User Types in Search Box
    ↓
setSearchQuery("plumbing")
    ↓
Component Re-renders
    ↓
filteredTasks = tasks.filter((task) => {
  const query = "plumbing".toLowerCase()
  return (
    task.title.includes(query) ||
    task.description.includes(query) ||
    task.category.includes(query) ||
    task.location.city.includes(query)
  )
})
    ↓
FlatList Displays Filtered Results
    ↓
Only shows tasks matching "plumbing"
```

---

## 🔄 Pull-to-Refresh Flow

```
User Pulls Down List
    ↓
onRefresh Event Fires
    ↓
handleRefresh() {
  setRefreshing(true)
  ↓
  dispatch(fetchTasks())
  ↓
  API Call
  ↓
  Get Fresh Data
  ↓
  Update Redux State
  ↓
  setRefreshing(false)
}
    ↓
List Updates with Fresh Data
```

---

## 📊 State Management

```
Redux Store
├─ auth
│  └─ user
│     └─ location { lat, lng } ← Used for distance
│
└─ tasks
   ├─ tasks: [ ] ← Task list
   ├─ isLoading: false
   ├─ error: null
   └─ pagination: {
       page: 1,
       pageSize: 20,
       total: 50,
       totalPages: 3
     }
```

---

## 🎯 Navigation Flow

```
App Stack
└─ Main Tabs
   ├─ Home Tab
   ├─ Browse Tab ← Current
   │  └─ BrowseScreen
   │     └─ [Click TaskCard]
   │        └─ Navigate to TaskDetail
   │           └─ TaskDetailScreen
   │              Params: { taskId: "task_1" }
   │
   ├─ MyTasks Tab
   ├─ Messages Tab
   └─ Profile Tab
```

---

## 🎨 UI State Transitions

```
Initial State
    ↓
┌─────────────────┐
│   Loading...    │
│      🔄         │
└─────────────────┘
    ↓
  Success?
    ├─ YES ─────────────────┐
    │                       │
    ▼                       ▼
Tasks Loaded          No Tasks Found
┌─────────────┐    ┌──────────────┐
│ [TaskCard]  │    │      🔍      │
│ [TaskCard]  │    │  No tasks    │
│ [TaskCard]  │    │   found      │
└─────────────┘    └──────────────┘
    │
    │ Error?
    └─ YES ────────────────┐
                           │
                           ▼
                    Error State
                   ┌──────────────┐
                   │      ⚠️      │
                   │    Error     │
                   │   [Retry]    │
                   └──────────────┘
```

---

## 💾 Data Persistence

```
App Session:
├─ Tasks stored in Redux
│  └─ Cleared on app close
│
└─ User location in Redux
   └─ Restored from AsyncStorage
      (if user logged in)
```

---

## 🔄 Component Lifecycle

```
Mount
  ↓
useEffect(() => {
  loadTasks()
}, [])
  ↓
Fetch Tasks
  ↓
Store in Redux
  ↓
Render FlatList
  ↓
User Interacts:
  ├─ Search → Filter locally
  ├─ Refresh → Re-fetch from API
  ├─ Click Card → Navigate
  └─ Scroll → Show more (if implemented)
  ↓
Unmount
  └─ Cleanup (if needed)
```

---

## 📱 Screen Composition

```
BrowseScreen
├─ SafeAreaView (Container)
│  ├─ Header
│  │  ├─ Title: "Browse Tasks"
│  │  └─ Subtitle: "X open tasks"
│  │
│  ├─ SearchBar
│  │  ├─ Search Icon
│  │  ├─ TextInput
│  │  └─ Clear Button (if text)
│  │
│  └─ FlatList
│     ├─ TaskCard (item 1)
│     │  ├─ Category Badge
│     │  ├─ Status Badge
│     │  ├─ Title
│     │  ├─ Description
│     │  ├─ Info Row
│     │  │  ├─ Budget
│     │  │  ├─ Distance
│     │  │  └─ Bid Count
│     │  ├─ Location
│     │  └─ View Details Button
│     │
│     ├─ TaskCard (item 2)
│     ├─ TaskCard (item 3)
│     └─ ...
│
└─ RefreshControl
```

---

## 🎯 API Integration Points

```
BrowseScreen
    ↓
useAppDispatch()
    ↓
dispatch(fetchTasks())
    ↓
taskSlice.ts
    ↓
taskService.getTasks()
    ↓
apiClient.get()
    ↓
axios
    ↓
HTTP GET /api/tasks
    ↓
Backend
```

---

## ✨ Feature Map

```
BrowseScreen Features:
├─ ✅ Auto-fetch on mount
├─ ✅ Display task list
├─ ✅ Search functionality
├─ ✅ Pull-to-refresh
├─ ✅ Loading states
├─ ✅ Error handling
├─ ✅ Empty state
└─ ✅ Navigation

TaskCard Features:
├─ ✅ Category badge
├─ ✅ Status indicator
├─ ✅ Title
├─ ✅ Description
├─ ✅ Budget
├─ ✅ Distance
├─ ✅ Bid count
├─ ✅ Location
└─ ✅ View Details button
```

---

## 🎉 Summary

Your Browse Tasks screen is complete with:

✅ Full API integration  
✅ Beautiful TaskCard component  
✅ Search functionality  
✅ Pull-to-refresh  
✅ All required fields  
✅ Navigation ready  
✅ Production-quality UI  

**Ready to use!** 🚀

