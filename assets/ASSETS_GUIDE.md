# 📱 App Assets Guide

## Current Status

**For development**, all image assets have been temporarily removed from `app.json` to allow the app to run without placeholder images.

## Required Assets (For Production)

When preparing for production, you'll need to create the following assets:

### 1. App Icon (`icon.png`)
- **Size**: 1024x1024 px
- **Format**: PNG (with transparency)
- **Location**: `./assets/icon.png`
- **Purpose**: Main app icon for iOS and Android

### 2. Splash Screen (`splash.png`)
- **Size**: 1284x2778 px (iPhone 12 Pro Max resolution)
- **Format**: PNG
- **Location**: `./assets/splash.png`
- **Background Color**: Currently set to `#0ea5e9` (Tradie blue)
- **Purpose**: Loading screen when app launches

### 3. Android Adaptive Icon (`adaptive-icon.png`)
- **Size**: 1024x1024 px
- **Format**: PNG (with transparency)
- **Location**: `./assets/adaptive-icon.png`
- **Purpose**: Android adaptive icon foreground

### 4. Notification Icon (`notification-icon.png`)
- **Size**: 96x96 px for Android (silhouette)
- **Format**: PNG
- **Location**: `./assets/notification-icon.png`
- **Requirements**: Should be white with transparent background for Android
- **Purpose**: Push notification icon

### 5. Favicon (`favicon.png`) 
- **Size**: 48x48 px or 32x32 px
- **Format**: PNG or ICO
- **Location**: `./assets/favicon.png`
- **Purpose**: Web version favicon

## Quick Asset Generation

### Option 1: Use Expo Asset Generator (Recommended)
```bash
# This will generate all required assets from a single 1024x1024 source
npx @expo/image-utils generate-icons --icon-fg ./path-to-your-source-icon.png
```

### Option 2: Use Online Tools
- **App Icon Generator**: https://www.appicon.co/
- **Splash Screen Generator**: https://www.pixelcut.ai/
- **Android Adaptive Icon**: https://romannurik.github.io/AndroidAssetStudio/

### Option 3: Design Assets Manually
Use tools like:
- Figma
- Adobe Illustrator
- Sketch
- Canva

## Asset Design Guidelines

### Brand Colors
- **Primary**: `#0ea5e9` (Sky Blue)
- **Secondary**: `#10b981` (Green)
- **Background**: `#ffffff` (White)
- **Text**: `#1f2937` (Dark Gray)

### Icon Design Tips
1. **Keep it simple**: Icon should be recognizable at small sizes
2. **Use brand colors**: Incorporate the sky blue (#0ea5e9)
3. **Avoid text**: Icons work better without words
4. **Consider safety area**: Don't place important elements at edges
5. **Test on both light and dark backgrounds**

### Suggested App Icon Concept
- A stylized wrench or toolbox in sky blue
- Simple, clean design
- Works well at all sizes
- Memorable and professional

## Current Configuration (Development)

The `app.json` is currently configured to run **without** these assets for development purposes:

```json
{
  "expo": {
    "splash": {
      "resizeMode": "contain",
      "backgroundColor": "#0ea5e9"
    }
    // No icon or image assets required for development
  }
}
```

## Re-enabling Assets

When your assets are ready, update `app.json`:

```json
{
  "expo": {
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "notification": {
      "icon": "./assets/notification-icon.png",
      "color": "#0ea5e9"
    }
  }
}
```

## Testing Assets

After adding assets:
```bash
# Clear cache and restart
npx expo start --clear

# Build preview
npx expo prebuild
```

---

**Note**: For now, the app will use Expo's default icon and a solid color splash screen during development. This is perfectly fine for testing and development! 🚀

