# TaskDetail Screen - Complete Flow Diagram

## 🔄 Complete User Journey

```
┌───────────────────────┐
│   BrowseScreen        │
│                       │
│  [TaskCard 1]         │
│  [TaskCard 2] ← Click │
│  [TaskCard 3]         │
└───────────┬───────────┘
            │
            │ navigation.navigate('TaskDetail', { taskId: 'task_2' })
            ▼
┌───────────────────────────────────────┐
│    TaskDetailScreen Mounts            │
└───────────┬───────────────────────────┘
            │
            ▼
    useEffect() Triggers
            │
            ├──────────────────┐
            │                  │
            ▼                  ▼
  fetchTaskById(taskId)   fetchBidsByTask(taskId)
            │                  │
            ▼                  ▼
┌─────────────────────┐ ┌──────────────────────┐
│ GET /api/tasks/{id} │ │ GET /tasks/{id}/bids │
└─────────┬───────────┘ └──────────┬───────────┘
          │                        │
          ▼                        ▼
    Task Details            Bids Array
          │                        │
          ▼                        ▼
┌────────────────────────────────────────┐
│   Redux Store Updated                  │
│   - currentTask = { task data }        │
│   - bids = [ bid1, bid2, ... ]         │
└────────────┬───────────────────────────┘
             │
             ▼
┌────────────────────────────────────────┐
│   Component Renders with Data          │
│                                        │
│   ┌──────────────────────────────┐    │
│   │ 🔨 Plumbing      [OPEN]      │    │
│   │                              │    │
│   │ Fix Leaking Kitchen Faucet   │    │
│   │ 💰 $150                      │    │
│   ├──────────────────────────────┤    │
│   │ Description                  │    │
│   │ Full task description...     │    │
│   ├──────────────────────────────┤    │
│   │ 📍 Location                  │    │
│   │ [MAP VIEW]                   │    │
│   ├──────────────────────────────┤    │
│   │ 👥 Offers (3)                │    │
│   │ [Offer Card 1]               │    │
│   │ [Offer Card 2]               │    │
│   │ [Offer Card 3]               │    │
│   ├──────────────────────────────┤    │
│   │   [ Make an Offer ]          │    │
│   └──────────────────────────────┘    │
└────────────────────────────────────────┘
```

---

## 💼 Make Offer Flow

```
User Clicks "Make an Offer"
    ↓
setShowOfferModal(true)
    ↓
┌──────────────────────────────────┐
│   Modal Slides Up               │
│                                 │
│  Make an Offer          ✕       │
│  ─────────────────────────────  │
│  Task Budget: $150              │
│                                 │
│  Your Offer Amount              │
│  $ [_____]                      │
│                                 │
│  Message                        │
│  ┌───────────────────────────┐  │
│  │ I can help you...         │  │
│  └───────────────────────────┘  │
│                                 │
│     [ Submit Offer ]            │
└──────────────────────────────────┘
    ↓
User enters:
- Amount: 130
- Message: "I can help you with this..."
    ↓
Clicks "Submit Offer"
    ↓
handleMakeOffer() {
  validate inputs ✓
  setSubmitting(true)
  ↓
  dispatch(createBid({
    taskId: 'task_2',
    amount: 130,
    message: '...'
  }))
}
    ↓
POST /api/bids
{
  "taskId": "task_2",
  "amount": 130,
  "message": "I can help you with this..."
}
    ↓
Backend Creates Bid
    ↓
Returns:
{
  "id": "bid_4",
  "taskId": "task_2",
  "taskerId": "current_user_id",
  "amount": 130,
  "message": "I can help you...",
  "status": "pending",
  "createdAt": "2025-10-24T15:00:00Z"
}
    ↓
Success!
    ↓
Alert.alert('Success', 'Your offer has been submitted!')
    ↓
setShowOfferModal(false) // Close modal
    ↓
dispatch(fetchBidsByTask(taskId)) // Refresh bids
    ↓
┌──────────────────────────────────┐
│  Offers (4)  ← Updated!         │
│  ┌────────────────────────────┐  │
│  │ 👤 You           $130      │  │  ← New offer!
│  │    Pending                 │  │
│  │    I can help you...       │  │
│  └────────────────────────────┘  │
│  [Other offers...]              │
└──────────────────────────────────┘
```

---

## 🗺️ Map Rendering Flow

```
Task Data Loaded
    ↓
task.location exists?
    ├─ YES ──────────────────┐
    │                        │
    │                        ▼
    │              Extract coordinates
    │              - latitude: 40.7128
    │              - longitude: -74.0060
    │                        │
    │                        ▼
    │              ┌─────────────────────┐
    │              │   MapView           │
    │              │   initialRegion: {  │
    │              │     lat: 40.7128,   │
    │              │     lng: -74.0060,  │
    │              │     delta: 0.01     │
    │              │   }                 │
    │              └─────────┬───────────┘
    │                        │
    │                        ▼
    │              ┌─────────────────────┐
    │              │   Marker            │
    │              │   coordinate: {     │
    │              │     lat: 40.7128,   │
    │              │     lng: -74.0060   │
    │              │   }                 │
    │              │   title: task.title │
    │              └─────────────────────┘
    │                        │
    │                        ▼
    │              ┌─────────────────────┐
    │              │   Rendered Map      │
    │              │                     │
    │              │        📍           │
    │              │     (marker)        │
    │              │                     │
    │              └─────────────────────┘
    │
    └─ NO ────────▶ Don't show map section
```

---

## 🎨 State Management

```
Redux Store State
├─ tasks
│  ├─ tasks: [ ] ← All tasks (from Browse)
│  ├─ currentTask: { task data } ← Current viewing
│  ├─ isLoading: boolean
│  └─ error: null
│
└─ bids
   ├─ bids: [ ] ← Offers for current task
   ├─ myBids: [ ] ← My submitted offers
   ├─ isLoading: boolean
   └─ error: null
```

### Actions Dispatched

```
1. On Mount:
   dispatch(fetchTaskById(taskId))
   dispatch(fetchBidsByTask(taskId))

2. On Make Offer:
   dispatch(createBid({ taskId, amount, message }))
   
3. After Offer Submitted:
   dispatch(fetchBidsByTask(taskId)) // Refresh
```

---

## 📊 Component Hierarchy

```
TaskDetailScreen
├─ SafeAreaView
│  ├─ ScrollView
│  │  ├─ Header Section (bg-white)
│  │  │  ├─ Category Badge
│  │  │  ├─ Status Badge
│  │  │  ├─ Title
│  │  │  ├─ Budget
│  │  │  └─ Posted Date
│  │  │
│  │  ├─ Description Section (bg-white)
│  │  │  ├─ Section Title
│  │  │  └─ Description Text
│  │  │
│  │  ├─ Location Section (bg-white)
│  │  │  ├─ Section Title
│  │  │  ├─ Address Text
│  │  │  └─ MapView
│  │  │     └─ Marker
│  │  │
│  │  ├─ Offers Section (bg-white)
│  │  │  ├─ Section Title ("Offers (3)")
│  │  │  └─ Offer Cards
│  │  │     ├─ Offer Card 1
│  │  │     │  ├─ Avatar
│  │  │     │  ├─ Tasker Name
│  │  │     │  ├─ Amount
│  │  │     │  ├─ Status Badge
│  │  │     │  └─ Message
│  │  │     ├─ Offer Card 2
│  │  │     └─ Offer Card 3
│  │  │
│  │  └─ Spacing (h-24)
│  │
│  └─ Make Offer Button (Fixed Bottom)
│     └─ TouchableOpacity
│
└─ Offer Modal
   └─ Modal (slide animation)
      └─ Overlay (bg-black/50)
         └─ Content (bg-white, rounded-t-3xl)
            ├─ Header
            │  ├─ Title
            │  └─ Close Button
            ├─ Budget Reference
            ├─ Amount Input
            ├─ Message Input
            └─ Submit Button
```

---

## 🔄 Conditional Rendering Logic

```
Is Loading?
├─ YES ──────────────────┐
│                        │
│                        ▼
│              ┌─────────────────┐
│              │  Loading State  │
│              │                 │
│              │      🔄         │
│              │   Loading...    │
│              └─────────────────┘
│
└─ NO ────────┐
              │
              ▼
        Has Task Data?
        ├─ YES ──────────┐
        │                │
        │                ▼
        │        Show Task Details
        │                │
        │                ▼
        │        Is My Task?
        │        ├─ YES ─────▶ Hide "Make Offer"
        │        └─ NO ──────┐
        │                    │
        │                    ▼
        │            Task Status = 'open'?
        │            ├─ YES ─▶ Show "Make Offer"
        │            └─ NO ──▶ Hide "Make Offer"
        │
        └─ NO ────────▶ Show Error / Empty State
```

---

## 📱 Screen Sections Breakdown

### 1. Header (Always Visible)

```
┌──────────────────────────────────┐
│ 🔨 Plumbing      [OPEN]          │
│                                  │
│ Fix Leaking Kitchen Faucet       │
│ 💰 $150                          │
│ Posted Oct 24, 2025              │
└──────────────────────────────────┘
```

### 2. Description (Always Visible)

```
┌──────────────────────────────────┐
│ Description                      │
│                                  │
│ The kitchen faucet has been      │
│ dripping for a week and needs    │
│ immediate attention...           │
└──────────────────────────────────┘
```

### 3. Location & Map (Conditional)

```
┌──────────────────────────────────┐
│ 📍 Location                      │
│                                  │
│ 123 Main St                      │
│ New York, NY 10001               │
│                                  │
│ ┌────────────────────────────┐   │
│ │      [MAP VIEW]            │   │
│ │         📍                 │   │
│ └────────────────────────────┘   │
└──────────────────────────────────┘

Shows if: task.location exists
```

### 4. Offers Section (Always Visible)

```
┌──────────────────────────────────┐
│ 👥 Offers (3)                    │
│                                  │
│ ┌────────────────────────────┐   │
│ │ 👤 John Doe      $120      │   │
│ │    Pending                 │   │
│ │    I can fix this...       │   │
│ └────────────────────────────┘   │
│                                  │
│ [More offers...]                 │
└──────────────────────────────────┘

Empty state if bids.length === 0:
┌──────────────────────────────────┐
│ 👥 Offers (0)                    │
│                                  │
│         📄                       │
│    No offers yet                 │
│ Be the first to make an offer!   │
└──────────────────────────────────┘
```

### 5. Make Offer Button (Conditional)

```
┌──────────────────────────────────┐
│     [ Make an Offer ]            │
└──────────────────────────────────┘

Shows if:
- !isMyTask (not task poster)
- AND task.status === 'open'
```

---

## ✨ Summary Flow

```
1. Navigation
   BrowseScreen → TaskDetail (with taskId)

2. Data Fetching
   - Fetch task details
   - Fetch bids/offers

3. Display
   - Title, description, budget
   - Location map with marker
   - List of offers

4. Interaction
   - Click "Make Offer"
   - Fill form in modal
   - Submit offer

5. Update
   - New offer appears in list
   - Confirmation shown

6. Complete! ✅
```

**Production-ready TaskDetail screen!** 🚀

