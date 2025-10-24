# 🔔 Notification Icon Guide

## Create a Notification Icon for Android

Your app needs a notification icon to display in the Android notification tray.

---

## 📐 Specifications

- **Size:** 96x96 pixels
- **Format:** PNG with transparency
- **Style:** Monochrome (white foreground on transparent background)
- **Name:** `notification-icon.png`
- **Location:** Save in this folder (`assets/`)

---

## 🎨 Design Guidelines

### Do's ✅
- Use simple, recognizable shapes
- Keep it bold and clear
- Use solid white color
- Transparent background
- Center the icon within the 96x96 canvas

### Don'ts ❌
- Don't use colors (will be colorized by system)
- Don't use gradients
- Don't make it too detailed
- Don't use text (keep it icon-only)

---

## 🛠️ How to Create

### Option 1: Use Your App Icon

1. Open your `icon.png` in an image editor (Photoshop, GIMP, Figma)
2. Resize to 96x96 pixels
3. Convert to monochrome (white on transparent)
4. Add white overlay or use "Threshold" adjustment
5. Save as `notification-icon.png`

### Option 2: Create from Scratch

1. Create new 96x96px image with transparent background
2. Draw your icon shape in white
3. Keep it centered with some padding
4. Save as PNG

### Option 3: Use Online Tools

**Android Asset Studio:**
https://romannurik.github.io/AndroidAssetStudio/icons-notification.html

1. Upload your icon or choose a material icon
2. Adjust size and padding
3. Download the generated `notification-icon.png`

**Figma Template:**
1. Create 96x96 frame
2. Draw icon in white (#FFFFFF)
3. Export as PNG with transparency

---

## 📱 Example Icons

Good notification icons:
- Bell (🔔)
- Checkmark (✅)
- Message bubble (💬)
- Star (⭐)
- Hammer/Tool (🔨)

For your Tradie app, consider:
- A simplified tool icon (hammer, wrench)
- A "T" letter mark
- A simplified version of your app logo

---

## 🧪 Testing Your Icon

1. Save your icon as `assets/notification-icon.png`
2. Update `app.json` (already done for you):
```json
{
  "notification": {
    "icon": "./assets/notification-icon.png"
  }
}
```
3. Rebuild the app:
```bash
expo prebuild --clean
```
4. Send a test notification
5. Check the notification tray on Android

---

## 🎨 Icon Color

The icon color is set in `app.json`:

```json
{
  "notification": {
    "color": "#0ea5e9"  // Sky blue
  }
}
```

Android will colorize your white icon with this color in the notification tray.

---

## 📦 What's Included

After creating your icon, you should have:

```
assets/
  ├── icon.png (your app icon)
  ├── notification-icon.png (NEW - notification icon)
  ├── adaptive-icon.png (Android adaptive icon)
  ├── favicon.png (web favicon)
  └── splash.png (splash screen)
```

---

## 🚀 Quick Tip

If you're in a hurry, you can temporarily use your app icon:

```bash
# Copy app icon as notification icon
cp assets/icon.png assets/notification-icon.png
```

This will work, but the icon might look too detailed in notifications. Create a proper monochrome version when you have time.

---

## ✅ Checklist

- [ ] Icon is 96x96 pixels
- [ ] Icon uses white color only (#FFFFFF)
- [ ] Background is transparent
- [ ] Icon is simple and recognizable
- [ ] Saved as `assets/notification-icon.png`
- [ ] Updated in `app.json`
- [ ] Tested on Android device

---

## 🎉 Done!

Your notification icon is now ready to display beautifully in Android notification trays!

---

**Need Help?**
- [Android Icon Guidelines](https://developer.android.com/develop/ui/views/notifications/badges)
- [Material Design Icons](https://fonts.google.com/icons)
- [Icon Design Best Practices](https://m3.material.io/styles/icons/overview)

