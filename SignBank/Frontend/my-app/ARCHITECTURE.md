# 🏗️ Architecture Overview - SignBank Enterprise

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     User's Hand Gesture                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Webcam Capture                            │
│                  (Browser WebRTC API)                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  MediaPipe Hands (CDN)                       │
│              - Hand Detection                                │
│              - Landmark Extraction                           │
│              - 21 points per hand                            │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              useGestureControl Hook                          │
│              - Finger Counting                               │
│              - Special Gesture Detection                     │
│              - Buffer & Debounce                             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  GestureEvent Emission                       │
│              { type: 'DIGIT', value: '1' }                   │
│              { type: 'THUMB_UP' }                            │
│              { type: 'GESTURE_ID', id: 'G001' }              │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│            useGlobalGestureNav Hook                          │
│            - Maps gestures to actions                        │
│            - Executes button callbacks                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Action Execution                            │
│              - Navigation                                    │
│              - Form Submission                               │
│              - Data Operations                               │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
├── AuthProvider
│   └── DataProvider
│       └── BrowserRouter
│           └── Routes
│               ├── Landing
│               │   └── GestureCamera
│               ├── GestureLogin
│               │   └── GestureCamera
│               ├── AdminDashboard
│               │   ├── AdminLayout
│               │   └── GestureCamera
│               ├── ManageUsers
│               │   ├── AdminLayout
│               │   ├── Modal
│               │   └── GestureCamera
│               ├── OperatorDashboard
│               │   ├── PortalLayout
│               │   └── GestureCamera
│               └── ViewerDashboard
│                   ├── PortalLayout
│                   └── GestureCamera
```

## Data Flow

### Authentication Flow
```
User Gesture
    ↓
Digit/Gesture Detection
    ↓
Form State Update
    ↓
Submit Gesture (Thumbs Up)
    ↓
AuthContext.login()
    ↓
Navigate to Dashboard
```

### Navigation Flow
```
User Shows Gesture
    ↓
useGestureControl detects
    ↓
GestureEvent emitted
    ↓
useGlobalGestureNav matches
    ↓
Button action executed
    ↓
React Router navigation
```

### Admin Management Flow
```
Admin Dashboard
    ↓
Show Gesture (1-5 fingers)
    ↓
Navigate to Management Page
    ↓
Perform CRUD operations
    ↓
Show Fist Gesture
    ↓
Back to Dashboard
```

## State Management

```
┌─────────────────────────────────────────────────────────────┐
│                     AuthContext                              │
│  - currentUser                                               │
│  - login()                                                   │
│  - logout()                                                  │
└─────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     DataContext                              │
│  - users, gestures, commands, pages, mappings                │
│  - refresh functions                                         │
└─────────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Mock Database (store.ts)                   │
│  - localStorage persistence                                  │
│  - CRUD operations                                           │
│  - Initial seed data                                         │
└─────────────────────────────────────────────────────────────┘
```

## Gesture Detection Pipeline

```
┌──────────────────────────────────────────────────────────────┐
│ Step 1: Hand Landmark Detection                              │
│ MediaPipe identifies 21 key points on hand                   │
│ Points: 0=wrist, 4=thumb tip, 8=index tip, etc.             │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 2: Finger Counting                                      │
│ - Thumb: Check x-position vs hand label                      │
│ - Others: Check if tip.y < middle_joint.y                    │
│ Result: 0-10 fingers (supports 2 hands)                      │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 3: Special Gesture Detection                            │
│ - THUMB_UP: Only thumb extended upward                       │
│ - THUMB_DOWN: Only thumb extended downward                   │
│ - OK: Thumb tip close to index tip                           │
│ - ROCK: Index + pinky up, middle + ring down                 │
│ - FIST: All fingers closed                                   │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 4: Buffering (7 frames)                                 │
│ Collect last 7 gesture detections                            │
│ [G001, G001, G001, G001, G001, G002, G001]                   │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 5: Confirmation (5/7 threshold)                         │
│ If same gesture appears 5+ times → CONFIRMED                 │
│ G001 appears 6 times → Emit G001 event                       │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 6: Cooldown Check (1200ms)                              │
│ Prevent same gesture from firing too quickly                 │
│ If last_gesture == current && time < 1200ms → SKIP           │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────┐
│ Step 7: Event Emission                                       │
│ Fire GestureEvent to page handler                            │
│ { type: 'GESTURE_ID', id: 'G001' }                           │
└──────────────────────────────────────────────────────────────┘
```

## File Structure

```
Frontend/my-app/
│
├── src/
│   ├── components/
│   │   ├── GestureCamera/
│   │   │   ├── GestureCamera.tsx       # Camera + overlay component
│   │   │   └── GestureCamera.css       # Styling
│   │   ├── Layout/
│   │   │   ├── AdminLayout.tsx         # Admin page wrapper
│   │   │   └── PortalLayout.tsx        # Operator/Viewer wrapper
│   │   └── ui/
│   │       ├── Modal.tsx               # Modal dialog
│   │       └── Modal.css
│   │
│   ├── hooks/
│   │   ├── useGestureControl.ts        # Core gesture detection
│   │   └── useGlobalGestureNav.ts      # Gesture navigation helper
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Landing.tsx             # Entry point
│   │   │   ├── GestureLogin.tsx        # Gesture auth
│   │   │   ├── AdminLogin.tsx          # Traditional auth
│   │   │   └── SetPassword.tsx         # First-time setup
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx      # Admin home
│   │   │   ├── ManageUsers.tsx         # User CRUD
│   │   │   ├── ManageGestures.tsx      # Gesture CRUD
│   │   │   ├── ManageCommands.tsx      # Command CRUD
│   │   │   ├── ManagePages.tsx         # Page CRUD
│   │   │   ├── ManageMappings.tsx      # Mapping CRUD
│   │   │   └── AdminAnalytics.tsx      # Analytics view
│   │   ├── operator/
│   │   │   ├── OperatorDashboard.tsx   # Operator home
│   │   │   └── OperatorBalance.tsx     # Balance view
│   │   └── viewer/
│   │       ├── ViewerDashboard.tsx     # Viewer home
│   │       ├── ViewerLogs.tsx          # Log view
│   │       └── ViewerAnalytics.tsx     # Analytics view
│   │
│   ├── context/
│   │   ├── AuthContext.tsx             # Authentication state
│   │   └── DataContext.tsx             # Application data
│   │
│   ├── db/
│   │   ├── store.ts                    # Mock database
│   │   ├── mockData.ts                 # Seed data
│   │   └── types.ts                    # TypeScript types
│   │
│   ├── routes/
│   │   └── ProtectedRoute.tsx          # Route guard
│   │
│   ├── App.tsx                         # Root component
│   ├── main.tsx                        # Entry point
│   └── index.css                       # Global styles
│
├── vision/
│   └── HandTracker.js                  # Original reference
│
├── index.html                          # HTML + MediaPipe CDN
├── package.json                        # Dependencies
├── tsconfig.json                       # TypeScript config
├── vite.config.ts                      # Vite config
│
└── Documentation/
    ├── README.md                       # Main docs
    ├── QUICKSTART.md                   # Getting started
    ├── GESTURE_GUIDE.md                # Technical guide
    ├── GESTURE_REFERENCE.md            # Quick reference
    ├── IMPLEMENTATION_SUMMARY.md       # Implementation
    └── ARCHITECTURE.md                 # This file
```

## Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend Layer                          │
│  React 19 + TypeScript + Vite                                │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────┴────────────────────────────────────┐
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Routing    │  │     UI       │  │   Charts     │      │
│  │ React Router │  │ Lucide Icons │  │  Recharts    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────┴────────────────────────────────────┐
│                   Gesture Detection Layer                    │
│  MediaPipe Hands (CDN) + Custom Logic                        │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────┴────────────────────────────────────┐
│                      Data Layer                              │
│  Mock Database (localStorage) + Context API                  │
└──────────────────────────────────────────────────────────────┘
```

## Performance Considerations

### Optimization Strategies
1. **Debouncing**: Prevents rapid-fire gesture events
2. **Buffering**: Confirms gestures over multiple frames
3. **Cooldown**: Prevents duplicate actions
4. **RequestAnimationFrame**: Smooth video processing
5. **Canvas Rendering**: Efficient landmark drawing

### Resource Usage
- **CPU**: MediaPipe processing (~10-20%)
- **Memory**: ~50-100MB for video + processing
- **Network**: CDN scripts loaded once
- **Storage**: localStorage for mock data

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Public Routes                             │
│  /, /admin/login, /login/gesture                             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  ProtectedRoute Guard                        │
│  - Check authentication                                      │
│  - Verify role permissions                                   │
│  - Redirect if unauthorized                                  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Protected Routes                           │
│  /admin/*, /operator/*, /viewer/*                            │
└─────────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Development                               │
│  npm run dev → Vite Dev Server → localhost:5173             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Production Build                          │
│  npm run build → TypeScript + Vite → dist/                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Deployment                                │
│  dist/ → Static Hosting (Vercel, Netlify, etc.)             │
└─────────────────────────────────────────────────────────────┘
```

## Extension Points

### Adding New Gestures
1. Define detection logic in `useGestureControl.ts`
2. Add to gesture database via Admin UI
3. Create command mappings
4. Test detection accuracy

### Adding New Pages
1. Create page component
2. Add route in `App.tsx`
3. Add `GestureCamera` component
4. Use `useGlobalGestureNav` for actions
5. Add to navigation menu

### Customizing Behavior
1. Adjust buffer size (default: 7)
2. Adjust confirmation threshold (default: 5)
3. Adjust cooldown period (default: 1200ms)
4. Modify gesture detection thresholds

---

**This architecture provides a scalable, maintainable foundation for gesture-controlled applications.**

Last Updated: March 27, 2026
