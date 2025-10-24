# Redux State Structure

## Complete State Tree

```javascript
{
  // Auth State (src/store/slices/authSlice.ts)
  auth: {
    user: {
      id: "user_id_123",
      email: "user@example.com",
      firstName: "John",
      lastName: "Doe",
      phone: "+1234567890",
      role: "poster",  // or "tasker" or "both"
      rating: 4.8,
      reviewCount: 24,
      createdAt: "2025-10-24T...",
      location: {
        latitude: 40.7128,
        longitude: -74.0060,
        address: "123 Main St",
        city: "New York",
        state: "NY",
        country: "USA",
        postcode: "10001"
      }
    },
    accessToken: "eyJhbGciOiJIUzI1NiIs...",
    isAuthenticated: true,
    isLoading: false,
    error: null
  },
  
  // Task State (src/store/slices/taskSlice.ts)
  tasks: {
    tasks: [
      {
        id: "task_1",
        title: "Fix leaking faucet",
        description: "Kitchen faucet is dripping...",
        category: "Plumbing",
        location: { ... },
        budget: 150,
        budgetType: "fixed",
        status: "open",
        posterId: "user_id_123",
        poster: { ... },
        images: ["url1", "url2"],
        deadline: "2025-10-30T...",
        createdAt: "2025-10-24T...",
        bidCount: 3
      },
      // ... more tasks
    ],
    myTasks: [ ... ],
    currentTask: { ... },
    isLoading: false,
    isLoadingMore: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 20,
      total: 100,
      totalPages: 5
    },
    filters: {
      category: "Plumbing",
      minBudget: 50,
      maxBudget: 500,
      location: { ... },
      radius: 10,
      sortBy: "recent"
    }
  },
  
  // Bid State (src/store/slices/bidSlice.ts)
  bids: {
    bids: [
      {
        id: "bid_1",
        taskId: "task_1",
        taskerId: "tasker_id",
        tasker: { ... },
        amount: 120,
        message: "I can fix this for you...",
        status: "pending",
        createdAt: "2025-10-24T..."
      },
      // ... more bids
    ],
    myBids: [ ... ],
    isLoading: false,
    error: null
  },
  
  // Chat State (src/store/slices/chatSlice.ts)
  chat: {
    chatRooms: [
      {
        id: "room_1",
        taskId: "task_1",
        task: { ... },
        participants: ["user_1", "user_2"],
        lastMessage: {
          id: "msg_1",
          content: "Hello!",
          senderId: "user_1",
          createdAt: "2025-10-24T...",
          read: false
        },
        unreadCount: 2,
        createdAt: "2025-10-24T..."
      },
      // ... more chat rooms
    ],
    currentChatRoom: { ... },
    messages: [
      {
        id: "msg_1",
        chatRoomId: "room_1",
        senderId: "user_1",
        sender: { ... },
        content: "Hello, when can you start?",
        type: "text",
        createdAt: "2025-10-24T...",
        read: true
      },
      // ... more messages
    ],
    isLoading: false,
    error: null
  }
}
```

## State Selectors

### Auth Selectors

```javascript
import { useAppSelector } from '@/store';

// Get entire auth state
const authState = useAppSelector((state) => state.auth);

// Get specific fields
const user = useAppSelector((state) => state.auth.user);
const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
const isLoading = useAppSelector((state) => state.auth.isLoading);
const error = useAppSelector((state) => state.auth.error);

// Get user details
const userName = useAppSelector((state) => 
  state.auth.user ? `${state.auth.user.firstName} ${state.auth.user.lastName}` : null
);
const userRole = useAppSelector((state) => state.auth.user?.role);
```

### Task Selectors

```javascript
// Get all tasks
const tasks = useAppSelector((state) => state.tasks.tasks);

// Get my tasks
const myTasks = useAppSelector((state) => state.tasks.myTasks);

// Get current task
const currentTask = useAppSelector((state) => state.tasks.currentTask);

// Get loading state
const isLoading = useAppSelector((state) => state.tasks.isLoading);

// Get pagination
const pagination = useAppSelector((state) => state.tasks.pagination);

// Get filters
const filters = useAppSelector((state) => state.tasks.filters);

// Get open tasks only
const openTasks = useAppSelector((state) => 
  state.tasks.tasks.filter(task => task.status === 'open')
);
```

### Bid Selectors

```javascript
// Get all bids for current task
const bids = useAppSelector((state) => state.bids.bids);

// Get my bids
const myBids = useAppSelector((state) => state.bids.myBids);

// Get pending bids
const pendingBids = useAppSelector((state) => 
  state.bids.bids.filter(bid => bid.status === 'pending')
);
```

### Chat Selectors

```javascript
// Get all chat rooms
const chatRooms = useAppSelector((state) => state.chat.chatRooms);

// Get current chat room
const currentChatRoom = useAppSelector((state) => state.chat.currentChatRoom);

// Get messages
const messages = useAppSelector((state) => state.chat.messages);

// Get unread count
const totalUnread = useAppSelector((state) => 
  state.chat.chatRooms.reduce((sum, room) => sum + (room.unreadCount || 0), 0)
);
```

## Derived State

Create custom selectors for complex logic:

```javascript
import { createSelector } from '@reduxjs/toolkit';

// Get tasks near user's location
export const selectNearbyTasks = createSelector(
  [(state) => state.tasks.tasks, (state) => state.auth.user?.location],
  (tasks, userLocation) => {
    if (!userLocation) return [];
    
    return tasks.filter(task => {
      const distance = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        task.location.latitude,
        task.location.longitude
      );
      return distance < 10; // Within 10km
    });
  }
);

// Get tasks I posted
export const selectMyPostedTasks = createSelector(
  [(state) => state.tasks.tasks, (state) => state.auth.user?.id],
  (tasks, userId) => {
    if (!userId) return [];
    return tasks.filter(task => task.posterId === userId);
  }
);

// Get tasks I'm bidding on
export const selectTasksImBiddingOn = createSelector(
  [(state) => state.tasks.tasks, (state) => state.bids.myBids],
  (tasks, myBids) => {
    const taskIds = myBids.map(bid => bid.taskId);
    return tasks.filter(task => taskIds.includes(task.id));
  }
);
```

## State Updates

### How State Changes

```javascript
// 1. Dispatch an action
dispatch(login({ email, password }));

// 2. Action flows through Redux
// auth/login/pending
//   → isLoading: true
//   → error: null

// 3. API call completes
// auth/login/fulfilled
//   → isLoading: false
//   → isAuthenticated: true
//   → user: { ... }
//   → accessToken: "..."

// 4. Component re-renders with new state
```

## State Persistence

### What's Stored in AsyncStorage

```javascript
// Keys stored:
@tradie_access_token    → JWT access token
@tradie_refresh_token   → JWT refresh token
@tradie_user_data       → User object (JSON string)
```

### What's Only in Redux

```javascript
// Ephemeral state (cleared on app restart):
- isLoading
- error
- filters
- pagination
- currentTask
- currentChatRoom
- messages (fetched fresh)
```

### What's Restored on App Start

```javascript
// In RootNavigator
useEffect(() => {
  dispatch(loadStoredAuth());
}, []);

// Restores from AsyncStorage:
- user
- accessToken
- isAuthenticated
```

## State Management Best Practices

### ✅ Do This

```javascript
// Use hooks for state access
const user = useAppSelector((state) => state.auth.user);

// Use dispatch for actions
const dispatch = useAppDispatch();
dispatch(login({ email, password }));

// Use async thunks for API calls
await dispatch(fetchTasks({ page: 1 }));
```

### ❌ Don't Do This

```javascript
// Don't mutate state directly
state.auth.user = newUser;  // ❌ Wrong

// Don't access store directly
import { store } from '@/store';
store.getState().auth.user;  // ❌ Avoid in components

// Don't make API calls in components without Redux
axios.get('/tasks');  // ❌ Use Redux thunks instead
```

## Debugging State

### React Native Debugger

```javascript
// View state in real-time
// Install React Native Debugger
// See all actions and state changes

// In debugger:
store.getState()
  → auth: { user: {...}, isAuthenticated: true, ... }
  → tasks: { tasks: [...], isLoading: false, ... }
```

### Log State Changes

```javascript
import { useEffect } from 'react';

const MyComponent = () => {
  const authState = useAppSelector((state) => state.auth);
  
  useEffect(() => {
    console.log('Auth state changed:', authState);
  }, [authState]);
};
```

### Check Specific Values

```javascript
// In any component
const checkState = () => {
  const state = store.getState();
  console.log('Is authenticated:', state.auth.isAuthenticated);
  console.log('User:', state.auth.user);
  console.log('Tasks count:', state.tasks.tasks.length);
};
```

## Summary

✅ **4 Redux Slices** - auth, tasks, bids, chat  
✅ **AsyncStorage Integration** - Persistent tokens  
✅ **Type Safety** - Full TypeScript support  
✅ **Auto Restore** - Login persists on restart  
✅ **Loading States** - Show spinners  
✅ **Error Handling** - Display errors  
✅ **Selectors** - Efficient data access  
✅ **Thunks** - API calls integrated  

Your Redux store is production-ready! 🚀

