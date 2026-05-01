# 🖐️ Gesture Control Guide - SignBank Enterprise

## Overview
SignBank Enterprise is a fully gesture-controlled application using MediaPipe Hands for real-time hand tracking and gesture recognition.

## Supported Gestures

### Finger Count Gestures (1-5 fingers)
- **G001 - One Finger** ☝️: Navigate to first option/action
- **G002 - Two Fingers** ✌️: Navigate to second option/action
- **G003 - Three Fingers** 🤌: Navigate to third option/action
- **G004 - Four Fingers** 🤘: Navigate to fourth option/action
- **G005 - Open Palm** 🖐️: Navigate to fifth option/action

### Special Gestures
- **THUMB_UP** 👍: Submit/Confirm/Sign In
- **THUMB_DOWN** 👎: Backspace/Delete
- **FIST** 👊: Back/Logout
- **ROCK** 🤘: Switch field/Next
- **OK** 👌: Select/OK

### Digit Entry (0-9)
For login screens, show 0-9 fingers to enter digits.

## Page-by-Page Gesture Mapping

### Landing Page
- **One Finger (G001)**: Admin Login
- **Two Fingers (G002)**: Operator/Viewer Login

### Gesture Login
- **1-5 Fingers**: Enter user ID digits
- **Thumbs Up**: Submit/Sign In
- **Thumbs Down**: Backspace
- **Fist**: Go Back (from password screen)

### Admin Dashboard
- **One Finger (G001)**: Manage Users
- **Two Fingers (G002)**: Manage Commands
- **Three Fingers (G003)**: Manage Gestures
- **Four Fingers (G004)**: Manage Pages
- **Open Palm (G005)**: View Analytics
- **OK Gesture**: Manage Mappings
- **Fist**: Logout

### Admin Management Pages
All admin management pages (Users, Commands, Gestures, Pages, Mappings, Analytics):
- **Fist**: Back to Admin Dashboard

### Operator Dashboard
Gestures are dynamically mapped based on database configuration:
- Commands are mapped to specific gestures (G001-G005)
- **Fist**: Logout

### Operator Balance
- **Fist**: Back to Operator Dashboard

### Viewer Dashboard
Gestures are dynamically mapped based on database configuration:
- Commands are mapped to specific gestures (G001-G005)
- **Fist**: Logout

### Viewer Pages (Logs, Analytics)
- **Fist**: Back to Viewer Dashboard (handled by PortalLayout)

## Technical Architecture

### Core Components

#### 1. `useGestureControl` Hook
Located: `src/hooks/useGestureControl.ts`
- Initializes MediaPipe Hands
- Processes hand landmarks
- Classifies gestures
- Emits gesture events with debouncing

#### 2. `useGlobalGestureNav` Hook
Located: `src/hooks/useGlobalGestureNav.ts`
- Maps gestures to button actions
- Provides simple API for page-level gesture handling

#### 3. `GestureCamera` Component
Located: `src/components/GestureCamera/GestureCamera.tsx`
- Displays live camera feed
- Shows hand tracking overlay
- Displays detected gesture labels

### Gesture Detection Logic

```typescript
// Finger counting
- Thumb: Check x-position relative to hand label
- Other fingers: Check if tip is above middle joint

// Special gestures
- THUMB_UP: Only thumb extended upward
- THUMB_DOWN: Only thumb extended downward
- OK: Thumb tip close to index tip
- ROCK: Index + pinky extended, middle + ring folded
- FIST: All fingers closed (0 count)
```

### Debouncing System
- Buffer size: 7 frames
- Confirmation threshold: 5 matching frames
- Cooldown: 1200ms between same gesture
- Prevents accidental triggers

## Usage Examples

### Adding Gesture Control to a Page

```typescript
import GestureCamera from '../../components/GestureCamera/GestureCamera';
import { useGlobalGestureNav } from '../../hooks/useGlobalGestureNav';

function MyPage() {
  const navigate = useNavigate();
  
  const buttons = [
    { 
      id: 'action1', 
      gestureId: 'G001', 
      action: () => navigate('/page1'), 
      label: 'Go to Page 1' 
    },
    { 
      id: 'back', 
      gestureType: 'FIST' as const, 
      action: () => navigate('/back'), 
      label: 'Go Back' 
    },
  ];
  
  const { handleGesture } = useGlobalGestureNav({ buttons });
  
  return (
    <div>
      {/* Your page content */}
      <GestureCamera onGesture={handleGesture} />
    </div>
  );
}
```

### Custom Gesture Handling

```typescript
import type { GestureEvent } from '../../hooks/useGestureControl';

const handleGesture = useCallback((evt: GestureEvent) => {
  if (evt.type === 'DIGIT') {
    console.log('Digit detected:', evt.value);
  }
  if (evt.type === 'GESTURE_ID') {
    console.log('Gesture ID:', evt.id);
  }
  if (evt.type === 'THUMB_UP') {
    console.log('Thumbs up!');
  }
}, []);
```

## Browser Requirements

- Modern browser with WebRTC support
- Camera access permission
- Recommended: Chrome, Edge, Firefox (latest versions)

## Performance Tips

1. Good lighting improves detection accuracy
2. Keep hand within camera frame
3. Hold gesture steady for 0.5-1 second
4. Avoid rapid hand movements
5. Position camera at chest/face level

## Troubleshooting

### Gestures not detected
- Check camera permissions
- Ensure good lighting
- Keep hand clearly visible
- Check browser console for errors

### Wrong gesture detected
- Hold gesture more steadily
- Ensure fingers are clearly extended/folded
- Adjust hand position relative to camera

### Camera not starting
- Check browser permissions
- Verify MediaPipe CDN scripts loaded
- Check network connection
- Try refreshing the page

## Development Notes

### MediaPipe Integration
MediaPipe Hands is loaded via CDN in `index.html`:
```html
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js"></script>
```

### Gesture Configuration
Gestures are stored in the mock database (`src/db/mockData.ts`) and can be managed through the Admin interface.

### Adding New Gestures
1. Define gesture detection logic in `useGestureControl.ts`
2. Add gesture to database via Admin panel
3. Create command mappings for roles
4. Test gesture recognition

## Future Enhancements

- [ ] Custom gesture training
- [ ] Multi-hand gesture combinations
- [ ] Gesture macros/sequences
- [ ] Voice feedback for accessibility
- [ ] Gesture recording and playback
- [ ] Advanced gesture analytics

---

Built with ❤️ using React, TypeScript, and MediaPipe
