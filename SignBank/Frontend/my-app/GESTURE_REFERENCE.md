# 🖐️ Gesture Reference Card

## Quick Reference Guide

### 🔢 Finger Count Gestures

| Gesture | Symbol | Name | Gesture ID | Common Use |
|---------|--------|------|------------|------------|
| ☝️ | One Finger | One Finger | G001 | First option/digit 1 |
| ✌️ | Two Fingers | Two Finger | G002 | Second option/digit 2 |
| 🤌 | Three Fingers | Three Finger | G003 | Third option/digit 3 |
| 🤘 | Four Fingers | Closed Mid Two | G004 | Fourth option/digit 4 |
| 🖐️ | Five Fingers | Open Palm | G005 | Fifth option/digit 5 |

### ⚡ Action Gestures

| Gesture | Symbol | Name | Gesture ID | Action |
|---------|--------|------|------------|--------|
| 👍 | Thumbs Up | Thumbs Up | G006 | Submit/Sign In/Confirm |
| 👎 | Thumbs Down | Thumbs Down | G007 | Backspace/Delete |
| 👊 | Fist | Fist | G008 | Back/Logout |
| 🤘 | Rock | Rock | - | Switch Field/Next |
| 👌 | OK | OK Sign | - | Select/OK |

## 📱 Page-Specific Mappings

### Landing Page
```
☝️ One Finger    → Admin Login
✌️ Two Fingers   → Operator/Viewer Login
```

### Gesture Login - User ID Entry
```
☝️ 1 Finger      → Digit 1
✌️ 2 Fingers     → Digit 2
🤌 3 Fingers     → Digit 3
🤘 4 Fingers     → Digit 4
🖐️ 5 Fingers     → Digit 5
👍 Thumbs Up     → Submit
👎 Thumbs Down   → Backspace
```

### Gesture Login - Password Entry
```
☝️ One Finger    → Add gesture to password
✌️ Two Fingers   → Add gesture to password
🤌 Three Fingers → Add gesture to password
🤘 Four Fingers  → Add gesture to password
🖐️ Open Palm     → Add gesture to password
👍 Thumbs Up     → Submit Password
👎 Thumbs Down   → Backspace
👊 Fist          → Go Back
```

### Admin Dashboard
```
☝️ One Finger    → Manage Users
✌️ Two Fingers   → Manage Commands
🤌 Three Fingers → Manage Gestures
🤘 Four Fingers  → Manage Pages
🖐️ Open Palm     → View Analytics
👌 OK Sign       → Manage Mappings
👊 Fist          → Logout
```

### Admin Management Pages
```
👊 Fist          → Back to Dashboard
```

### Operator Dashboard
```
Dynamic mapping based on database configuration
Commands are mapped to G001-G005
👊 Fist          → Logout
```

### Operator Balance
```
👊 Fist          → Back to Dashboard
```

### Viewer Dashboard
```
Dynamic mapping based on database configuration
Commands are mapped to G001-G005
👊 Fist          → Logout
```

### Viewer Pages (Logs, Analytics)
```
👊 Fist          → Back to Dashboard
```

## 🎯 Gesture Detection Tips

### For Best Results:
1. **Lighting**: Ensure good, even lighting on your hand
2. **Position**: Keep hand 1-2 feet from camera
3. **Clarity**: Make gestures distinct and clear
4. **Duration**: Hold gesture for ~1 second
5. **Background**: Plain backgrounds work best

### Common Mistakes:
❌ Moving hand too quickly
❌ Partially extended fingers
❌ Hand too close/far from camera
❌ Poor lighting conditions
❌ Not holding gesture long enough

### Correct Technique:
✅ Steady hand position
✅ Clearly extended or folded fingers
✅ Optimal distance from camera
✅ Good lighting
✅ Hold for 1 second

## 🔍 Gesture Detection States

### Visual Feedback
- **Green landmarks**: Hand detected successfully
- **Gesture label**: Shows current detected gesture
- **Active status**: Camera is processing
- **Loading status**: Initializing camera

### Detection Confidence
The system uses a buffer to confirm gestures:
- Requires 5 out of 7 consecutive frames to match
- 1200ms cooldown between same gesture
- Prevents accidental triggers

## 📊 Gesture Hierarchy

### Priority Order (when multiple gestures possible):
1. Special gestures (THUMB_UP, THUMB_DOWN, OK, ROCK, FIST)
2. Finger count gestures (1-5)
3. Unknown (no clear gesture detected)

## 🎨 Visual Indicators

### On Screen
- **Camera Feed**: Live video with hand overlay
- **Hand Landmarks**: Red dots on key hand points
- **Connections**: Green lines connecting landmarks
- **Gesture Label**: Yellow text showing detected gesture
- **Status Dot**: Green (active) or Gray (loading)

### On Cards/Buttons
- **Gesture Hints**: Small text showing mapped gesture
- **Emoji Symbols**: Visual representation of gesture
- **Hover Effects**: Cards highlight on hover

## 🚀 Quick Actions

### Universal Actions (Work Everywhere)
- **👊 Fist**: Always goes back or logs out
- **👍 Thumbs Up**: Always submits or confirms

### Context-Specific Actions
- **Finger counts**: Navigate options (1-5)
- **👎 Thumbs Down**: Delete/backspace in input contexts
- **🤘 Rock**: Switch between fields
- **👌 OK**: Special selections

## 📝 Notes

- Gestures are case-insensitive (system handles all variations)
- Some gestures may overlap (system prioritizes special gestures)
- Database-driven mappings can be customized per role
- Admin can modify gesture-command mappings
- All gestures work without backend connection

## 🔧 Troubleshooting

### Gesture Not Detected?
1. Check camera permissions
2. Improve lighting
3. Adjust hand position
4. Hold gesture longer
5. Make gesture more distinct

### Wrong Gesture Detected?
1. Make fingers more clearly extended/folded
2. Hold position steadier
3. Adjust hand angle
4. Check gesture reference above

### Camera Not Working?
1. Check browser permissions
2. Refresh the page
3. Close other apps using camera
4. Try different browser

---

**Print this page for quick reference while using the application!**

Last Updated: 2026-03-27
