# 🔔 Push Notifications - Setup Guide

## 📋 Quick Setup Steps

Follow these steps to get push notifications working in your Tradie app!

---

## Step 1: Install Dependencies

```bash
# Install required packages
npm install expo-notifications expo-device

# Or with yarn
yarn add expo-notifications expo-device
```

**Already Done! ✅** These are already added to your `package.json`.

---

## Step 2: Get Your Expo Project ID

### Option A: Existing Expo Account

1. Go to [https://expo.dev/](https://expo.dev/)
2. Sign in to your account
3. Select your project (or create a new one)
4. Copy your **Project ID** from the project settings

### Option B: Create New Project

```bash
# Login to Expo
expo login

# Create new project (if needed)
eas init

# Your project ID will be shown
```

### Option C: Check Existing Project

```bash
# If you already have a project
expo whoami
eas project:info

# Look for "Project ID"
```

---

## Step 3: Update app.json

Open `app.json` and replace `"your-project-id-here"` with your actual Expo project ID:

```json
{
  "expo": {
    "extra": {
      "eas": {
        "projectId": "YOUR_ACTUAL_PROJECT_ID"
      }
    }
  }
}
```

**Example:**
```json
{
  "expo": {
    "extra": {
      "eas": {
        "projectId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
      }
    }
  }
}
```

---

## Step 4: Create Notification Icon (Optional)

Create a notification icon for Android:

1. **Size:** 96x96px PNG
2. **Style:** Monochrome white on transparent background
3. **Save as:** `assets/notification-icon.png`

**Tip:** You can use your app icon with a white overlay for simplicity.

---

## Step 5: Install Backend Dependencies

Your FastAPI backend needs to send push notifications. Install the required package:

```bash
# Python backend
pip install requests

# Or add to requirements.txt
echo "requests>=2.31.0" >> requirements.txt
pip install -r requirements.txt
```

---

## Step 6: Implement Backend Endpoints

Add these endpoints to your FastAPI backend:

```python
# app/routes/users.py

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class PushTokenData(BaseModel):
    token: str
    deviceId: str
    platform: str  # 'ios' | 'android' | 'web'

class NotificationPreferences(BaseModel):
    newOffers: Optional[bool] = True
    newMessages: Optional[bool] = True
    taskUpdates: Optional[bool] = True
    bidUpdates: Optional[bool] = True

@router.post("/users/{user_id}/push-token")
async def save_push_token(
    user_id: str,
    data: PushTokenData,
    current_user: User = Depends(get_current_user)
):
    """Save Expo push token for user"""
    # Save to database
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {
            "pushToken": data.token,
            "deviceId": data.deviceId,
            "platform": data.platform,
            "pushTokenUpdatedAt": datetime.utcnow()
        }}
    )
    return {"message": "Push token saved successfully"}

@router.delete("/users/{user_id}/push-token")
async def remove_push_token(
    user_id: str,
    data: dict,
    current_user: User = Depends(get_current_user)
):
    """Remove push token (on logout)"""
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$unset": {"pushToken": ""}}
    )
    return {"message": "Push token removed"}

@router.get("/users/{user_id}/notification-preferences")
async def get_notification_preferences(
    user_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get notification preferences"""
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    prefs = user.get("notificationPreferences", {})
    return NotificationPreferences(**prefs)

@router.patch("/users/{user_id}/notification-preferences")
async def update_notification_preferences(
    user_id: str,
    prefs: NotificationPreferences,
    current_user: User = Depends(get_current_user)
):
    """Update notification preferences"""
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {"notificationPreferences": prefs.dict(exclude_unset=True)}}
    )
    return prefs
```

---

## Step 7: Implement Notification Sender

Create a helper function to send push notifications:

```python
# app/services/notifications.py

import requests
from typing import Dict, Optional

EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send"

async def send_push_notification(
    token: str,
    title: str,
    body: str,
    data: Dict,
    channel_id: Optional[str] = "default",
    sound: str = "default",
    priority: str = "high"
):
    """Send push notification via Expo"""
    
    if not token or not token.startswith("ExponentPushToken"):
        print(f"Invalid push token: {token}")
        return None
    
    message = {
        "to": token,
        "sound": sound,
        "title": title,
        "body": body,
        "data": data,
        "priority": priority,
        "channelId": channel_id,
    }
    
    try:
        response = requests.post(
            EXPO_PUSH_URL,
            json=message,
            headers={
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            timeout=10
        )
        response.raise_for_status()
        result = response.json()
        
        if result.get("data", {}).get("status") == "error":
            print(f"Error sending notification: {result}")
            # Handle error (e.g., remove invalid token)
        
        return result
    except Exception as e:
        print(f"Failed to send push notification: {e}")
        return None

# Helper functions for common notification types

async def notify_new_offer(task_poster_id: str, offer_amount: float, offerer_name: str, task_id: str):
    """Notify task poster about new offer"""
    user = await db.users.find_one({"_id": ObjectId(task_poster_id)})
    
    if not user or not user.get("pushToken"):
        return
    
    # Check preferences
    prefs = user.get("notificationPreferences", {})
    if not prefs.get("newOffers", True):
        return
    
    await send_push_notification(
        token=user["pushToken"],
        title="🎯 New Offer Received!",
        body=f"{offerer_name} offered ${offer_amount} for your task",
        data={
            "type": "new_offer",
            "taskId": task_id,
        },
        channel_id="offers"
    )

async def notify_new_message(receiver_id: str, sender_name: str, message_preview: str, chat_room_id: str):
    """Notify user about new message"""
    user = await db.users.find_one({"_id": ObjectId(receiver_id)})
    
    if not user or not user.get("pushToken"):
        return
    
    prefs = user.get("notificationPreferences", {})
    if not prefs.get("newMessages", True):
        return
    
    await send_push_notification(
        token=user["pushToken"],
        title="💬 New Message",
        body=f"{sender_name}: {message_preview}",
        data={
            "type": "new_message",
            "chatRoomId": chat_room_id,
        },
        channel_id="messages"
    )

async def notify_task_completed(task_poster_id: str, task_title: str, task_id: str):
    """Notify task poster that task is completed"""
    user = await db.users.find_one({"_id": ObjectId(task_poster_id)})
    
    if not user or not user.get("pushToken"):
        return
    
    prefs = user.get("notificationPreferences", {})
    if not prefs.get("taskUpdates", True):
        return
    
    await send_push_notification(
        token=user["pushToken"],
        title="✅ Task Completed!",
        body=f"Your task '{task_title}' has been completed",
        data={
            "type": "task_completed",
            "taskId": task_id,
        },
        channel_id="tasks"
    )
```

---

## Step 8: Integrate Notification Calls

Add notification calls to your backend routes:

```python
# When a new offer is created
@router.post("/bids")
async def create_bid(...):
    # ... create bid logic ...
    
    # Send notification
    await notify_new_offer(
        task_poster_id=task.posterId,
        offer_amount=bid.amount,
        offerer_name=current_user.firstName,
        task_id=task_id
    )
    
    return bid

# When a new message is sent
@router.post("/messages")
async def send_message(...):
    # ... send message logic ...
    
    # Notify receiver
    await notify_new_message(
        receiver_id=receiver.id,
        sender_name=current_user.firstName,
        message_preview=message.content[:50],
        chat_room_id=chat_room_id
    )
    
    return message

# When task is completed
@router.patch("/tasks/{task_id}/complete")
async def complete_task(...):
    # ... complete task logic ...
    
    # Notify poster
    await notify_task_completed(
        task_poster_id=task.posterId,
        task_title=task.title,
        task_id=task_id
    )
    
    return task
```

---

## Step 9: Test on Physical Device

```bash
# Start development server
npm start

# OR
expo start

# Scan QR code with your physical device
# Push notifications DON'T work in simulators!
```

---

## Step 10: Test Notifications

### Method 1: Use Settings Screen

1. Run the app
2. Login
3. Navigate to Settings (you'll need to add a route)
4. Tap "Test New Offer"
5. Should see notification after 1 second

### Method 2: Send from Backend

```python
# Add test endpoint (remove in production)
@router.post("/test/notification/{user_id}")
async def test_notification(user_id: str):
    await notify_new_offer(
        task_poster_id=user_id,
        offer_amount=150.00,
        offerer_name="Test User",
        task_id="test-123"
    )
    return {"message": "Test notification sent"}
```

---

## ✅ Verification Checklist

- [ ] Dependencies installed (`expo-notifications`, `expo-device`)
- [ ] Expo project ID in `app.json`
- [ ] Notification icon created (optional)
- [ ] Backend endpoints implemented
- [ ] Notification sender function created
- [ ] Notification calls integrated
- [ ] Testing on physical device
- [ ] Permission dialog appears
- [ ] Token saved to backend
- [ ] Foreground notifications work (alert dialog)
- [ ] Background notifications work (system tray)
- [ ] Navigation from notifications works
- [ ] Badge count updates

---

## 🐛 Troubleshooting

### Error: "Must use physical device"
**Solution:** Push notifications only work on real devices, not simulators.

### Error: "projectId not found"
**Solution:** Update `app.json` with your Expo project ID from expo.dev

### Error: "Failed to get push token"
**Solution:**
1. Check Expo project ID
2. Run `expo prebuild --clean` (if using bare workflow)
3. Check console for specific errors

### Error: Backend not receiving token
**Solution:**
1. Check network logs
2. Verify endpoint URL
3. Check authentication headers
4. Test endpoint with Postman

### Notifications not appearing
**Solution:**
1. Check device notification settings
2. Ensure app is in background
3. Check "Do Not Disturb" mode
4. Test with local notification first

---

## 🎉 All Done!

You're now ready to send push notifications!

**Next Steps:**
1. Test thoroughly on physical device
2. Monitor notification delivery rates
3. Handle edge cases (invalid tokens, network errors)
4. Implement notification history/logs
5. Consider using Firebase Cloud Messaging for production

---

**Need Help?**
- 📖 [Full Documentation](./PUSH_NOTIFICATIONS_COMPLETE.md)
- 📋 [Quick Reference](./PUSH_NOTIFICATIONS_SUMMARY.md)
- 🔧 [Expo Docs](https://docs.expo.dev/push-notifications/overview/)

---

**Last Updated:** October 24, 2025  
**Version:** 1.0.0

