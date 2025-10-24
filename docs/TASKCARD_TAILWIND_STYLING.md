# TaskCard - Tailwind Styling Guide

## 🎨 Airtasker-Style Design with Tailwind/NativeWind

This guide shows how the TaskCard is styled using Tailwind CSS classes via NativeWind.

---

## 🆚 StyleSheet vs Tailwind Comparison

### Old Way (StyleSheet)

```tsx
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
});

<View style={styles.card}>...</View>
```

### New Way (Tailwind/NativeWind) ✨

```tsx
<View className="bg-white rounded-2xl p-4 mb-3 border border-gray-200 shadow-sm">
  ...
</View>
```

**Benefits:**
- ✅ More concise
- ✅ Easier to read
- ✅ Consistent with web development
- ✅ No need to define styles separately
- ✅ Better for rapid prototyping

---

## 📋 Complete Class Reference

### Card Container

```tsx
className="bg-white rounded-2xl p-4 mb-3 border border-gray-200 shadow-sm active:opacity-70"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `bg-white` | background-color | #ffffff |
| `rounded-2xl` | border-radius | 16px |
| `p-4` | padding | 16px |
| `mb-3` | margin-bottom | 12px |
| `border` | border-width | 1px |
| `border-gray-200` | border-color | #e5e7eb |
| `shadow-sm` | box-shadow | 0 1px 2px rgba(0,0,0,0.05) |
| `active:opacity-70` | opacity (on press) | 0.7 |

---

### Category Badge

```tsx
className="bg-sky-50 px-3 py-1.5 rounded-full flex-row items-center gap-1"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `bg-sky-50` | background-color | #f0f9ff (light blue) |
| `px-3` | padding-left/right | 12px |
| `py-1.5` | padding-top/bottom | 6px |
| `rounded-full` | border-radius | 9999px (pill shape) |
| `flex-row` | flex-direction | row |
| `items-center` | align-items | center |
| `gap-1` | gap | 4px |

---

### Status Badge

```tsx
className="bg-green-50 px-2.5 py-1 rounded-lg"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `bg-green-50` | background-color | #dcfce7 (light green) |
| `px-2.5` | padding-left/right | 10px |
| `py-1` | padding-top/bottom | 4px |
| `rounded-lg` | border-radius | 8px |

**Color Variations:**
- `bg-green-50` → Open (light green)
- `bg-amber-50` → Assigned (light yellow)
- `bg-blue-50` → In Progress (light blue)
- `bg-gray-50` → Other (light gray)

---

### Typography Classes

#### Title

```tsx
className="text-gray-900 text-lg font-bold mb-2 leading-6"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `text-gray-900` | color | #1f2937 (dark) |
| `text-lg` | font-size | 18px |
| `font-bold` | font-weight | 700 |
| `mb-2` | margin-bottom | 8px |
| `leading-6` | line-height | 24px |

#### Description

```tsx
className="text-gray-600 text-sm mb-3 leading-5"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `text-gray-600` | color | #4b5563 (medium gray) |
| `text-sm` | font-size | 14px |
| `mb-3` | margin-bottom | 12px |
| `leading-5` | line-height | 20px |

#### Category Text

```tsx
className="text-sky-500 text-xs font-semibold"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `text-sky-500` | color | #0ea5e9 (blue) |
| `text-xs` | font-size | 12px |
| `font-semibold` | font-weight | 600 |

---

### Layout Classes

#### Flex Row

```tsx
className="flex-row items-center justify-between mb-3"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `flex-row` | flex-direction | row |
| `items-center` | align-items | center |
| `justify-between` | justify-content | space-between |
| `mb-3` | margin-bottom | 12px |

#### Gap Utility

```tsx
className="flex-row items-center gap-4"
```

| Class | CSS Property | Value |
|-------|--------------|-------|
| `gap-1` | gap | 4px |
| `gap-2` | gap | 8px |
| `gap-3` | gap | 12px |
| `gap-4` | gap | 16px |

---

## 🎨 Color Palette

### Grays

```tsx
text-gray-400  // #9ca3af - Light (location)
text-gray-600  // #4b5563 - Medium (description, info)
text-gray-700  // #374151 - Dark (budget)
text-gray-900  // #1f2937 - Darkest (title)

bg-gray-50     // #f9fafb - Background
bg-gray-100    // #f3f4f6 - Divider
bg-gray-200    // #e5e7eb - Border
```

### Blues (Primary)

```tsx
text-sky-500   // #0ea5e9 - Primary action
bg-sky-50      // #f0f9ff - Badge background
```

### Status Colors

```tsx
// Green (Open)
bg-green-50    // #dcfce7
text-green-600 // #16a34a

// Amber (Assigned)
bg-amber-50    // #fef3c7
text-amber-600 // #d97706

// Blue (In Progress)
bg-blue-50     // #dbeafe
text-blue-600  // #2563eb
```

---

## 📐 Spacing System

### Padding

```tsx
p-1   // 4px
p-2   // 8px
p-3   // 12px
p-4   // 16px (most common)
p-6   // 24px

px-3  // horizontal padding 12px
py-1.5 // vertical padding 6px
```

### Margin

```tsx
m-1   // 4px
m-2   // 8px
m-3   // 12px (most common)
m-4   // 16px

mb-2  // margin-bottom 8px
mb-3  // margin-bottom 12px
mt-1  // margin-top 4px
```

### Gap

```tsx
gap-1  // 4px - tight
gap-2  // 8px - normal
gap-3  // 12px
gap-4  // 16px - loose
```

---

## 🔄 Responsive & Interactive Classes

### Touch Feedback

```tsx
// Opacity on press
className="... active:opacity-70"

// Scale on press (requires reanimated)
className="... active:scale-95"

// Background change on press
className="... active:bg-gray-50"
```

### Conditional Classes

```tsx
// Dynamic status colors
className={`
  px-2.5 py-1 rounded-lg
  ${task.status === 'open' ? 'bg-green-50' : 'bg-gray-50'}
`}

// Dynamic text colors
className={`
  text-xs font-semibold
  ${task.status === 'open' ? 'text-green-600' : 'text-gray-600'}
`}
```

---

## 🎯 Common Patterns

### Pill-Shaped Badge

```tsx
<View className="bg-sky-50 px-3 py-1.5 rounded-full">
  <Text className="text-sky-500 text-xs font-semibold">
    Category
  </Text>
</View>
```

### Icon + Text Row

```tsx
<View className="flex-row items-center gap-1">
  <Ionicons name="cash-outline" size={16} color="#6b7280" />
  <Text className="text-gray-700 text-sm font-semibold">
    $150
  </Text>
</View>
```

### Divider Line

```tsx
<View className="border-t border-gray-100 pt-3 mt-1">
  ...
</View>
```

### Horizontal Stack with Spacing

```tsx
<View className="flex-row items-center gap-4">
  <View>...</View>
  <View>...</View>
  <View>...</View>
</View>
```

---

## 🔧 Customization Examples

### 1. Change Primary Color

```tsx
// From blue to purple
className="bg-purple-50 text-purple-500"  // Badge
className="text-purple-500"               // Action button
```

### 2. Larger Card

```tsx
// Increase padding and size
className="bg-white rounded-3xl p-6 mb-4 ..."
className="text-xl font-bold ..."  // Larger title
```

### 3. Add Border Accent

```tsx
// Left border accent
className="bg-white rounded-2xl p-4 border-l-4 border-l-sky-500 ..."
```

### 4. Darker Theme

```tsx
// Dark mode variant
className="bg-gray-800 rounded-2xl p-4 ..."
className="text-white text-lg ..."  // Light text
className="text-gray-300 text-sm ..." // Gray text
```

### 5. Compact Card

```tsx
// Smaller padding and text
className="bg-white rounded-xl p-3 mb-2 ..."
className="text-base font-semibold ..."  // Smaller title
className="text-xs ..."  // Smaller description
```

---

## 📊 Before & After Comparison

### Complete Card - StyleSheet Approach

```tsx
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  categoryBadge: {
    backgroundColor: '#f0f9ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    color: '#1f2937',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  // ... 20+ more styles
});

<View style={styles.card}>
  <View style={styles.categoryBadge}>
    <Text style={styles.categoryText}>...</Text>
  </View>
  <Text style={styles.title}>...</Text>
</View>
```

**Lines of code: ~100+**

### Complete Card - Tailwind Approach ✨

```tsx
<View className="bg-white rounded-2xl p-4 mb-3 border border-gray-200 shadow-sm">
  <View className="bg-sky-50 px-3 py-1.5 rounded-full flex-row items-center">
    <Text className="text-sky-500 text-xs font-semibold">...</Text>
  </View>
  <Text className="text-gray-900 text-lg font-bold mb-2">...</Text>
</View>
```

**Lines of code: ~30**

**Reduction: 70% fewer lines!**

---

## ✨ Advantages of Tailwind Approach

1. **Faster Development**
   - No need to write StyleSheet
   - Inline styling with className
   - Rapid prototyping

2. **Better Maintainability**
   - Consistent naming
   - Easy to scan and understand
   - Fewer files to manage

3. **Smaller Bundle**
   - Only used classes included
   - Tree-shakable
   - Optimized for production

4. **Design System**
   - Built-in design tokens
   - Consistent spacing
   - Predefined color palette

5. **Responsive**
   - Easy breakpoints (if needed)
   - Conditional classes
   - Platform-specific styles

---

## 🎉 Summary

**TaskCard with Tailwind includes:**

✅ **Airtasker-style design** - Professional UI  
✅ **Tailwind/NativeWind classes** - Modern approach  
✅ **White rounded cards** - Clean appearance  
✅ **Subtle shadows** - Depth and dimension  
✅ **Consistent colors** - Design system  
✅ **Responsive layout** - Adapts to content  
✅ **70% less code** - Compared to StyleSheet  
✅ **Easy to customize** - Just change classes  

**Production-ready and beautiful!** 🚀

