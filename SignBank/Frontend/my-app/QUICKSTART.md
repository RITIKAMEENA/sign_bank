# 🚀 Quick Start - SignBank Enterprise

## Installation & Setup

### 1. Install Dependencies
```bash
cd Frontend/my-app
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## First Time Usage

### Allow Camera Access
When you first open the app, your browser will ask for camera permission. Click "Allow" to enable gesture control.

### Test Gestures
1. Navigate to the landing page
2. You should see the camera feed at the bottom
3. Try showing different finger counts (1-5) to see gesture detection

## Demo Accounts

### Admin Login
- Navigate to Admin card (or show **1 finger**)
- Username: `admin`
- Password: `admin123`

### Operator Login (Gesture-based)
- Navigate to Operator card (or show **2 fingers**)
- User ID: `1111` (show 1 finger four times)
- Password: Show gesture sequence (e.g., One Finger → Two Fingers → Three Fingers)
- Use **Thumbs Up** to submit
- Use **Thumbs Down** to backspace

### Viewer Login (Gesture-based)
- Navigate to Viewer card (or show **2 fingers**)
- User ID: `2111`
- Password: Show gesture sequence
- Use **Thumbs Up** to submit

## Gesture Cheat Sheet

### Navigation Gestures
- ☝️ **1 Finger**: First option
- ✌️ **2 Fingers**: Second option
- 🤌 **3 Fingers**: Third option
- 🤘 **4 Fingers**: Fourth option
- 🖐️ **5 Fingers**: Fifth option

### Action Gestures
- 👍 **Thumbs Up**: Submit/Confirm
- 👎 **Thumbs Down**: Backspace/Delete
- 👊 **Fist**: Back/Logout
- 🤘 **Rock**: Switch field
- 👌 **OK**: Select/OK

## Tips for Best Experience

1. **Lighting**: Use good lighting for better detection
2. **Position**: Keep your hand clearly visible in the camera frame
3. **Steady**: Hold gestures for about 1 second
4. **Distance**: Position your hand 1-2 feet from the camera
5. **Background**: Plain backgrounds work best

## Common Issues

### Camera not working?
- Check browser permissions (Settings → Privacy → Camera)
- Try refreshing the page
- Make sure no other app is using the camera

### Gestures not detected?
- Ensure your hand is well-lit
- Keep fingers clearly extended or folded
- Hold the gesture steady for 1 second
- Check the gesture label on screen to see what's detected

### Wrong gesture detected?
- Make gestures more distinct
- Hold position longer
- Adjust hand angle relative to camera

## Project Structure

```
Frontend/my-app/
├── src/
│   ├── components/
│   │   ├── GestureCamera/      # Camera component with gesture overlay
│   │   ├── Layout/              # Layout components
│   │   └── ui/                  # UI components
│   ├── hooks/
│   │   ├── useGestureControl.ts      # Core gesture detection
│   │   └── useGlobalGestureNav.ts    # Gesture navigation helper
│   ├── pages/
│   │   ├── admin/               # Admin pages
│   │   ├── auth/                # Login pages
│   │   ├── operator/            # Operator pages
│   │   └── viewer/              # Viewer pages
│   ├── context/                 # React contexts
│   ├── db/                      # Mock database
│   └── routes/                  # Route protection
├── vision/
│   └── HandTracker.js           # Original gesture logic reference
└── index.html                   # MediaPipe CDN scripts
```

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Next Steps

1. Explore the Admin Dashboard to manage users, gestures, and mappings
2. Try the Operator Dashboard to see dynamic gesture-command mapping
3. Check the Analytics page to see gesture usage statistics
4. Read `GESTURE_GUIDE.md` for detailed technical documentation

## Need Help?

- Check `GESTURE_GUIDE.md` for detailed gesture documentation
- Review the code in `src/hooks/useGestureControl.ts` for gesture logic
- Look at example implementations in page components

---

Happy gesture controlling! 🖐️
