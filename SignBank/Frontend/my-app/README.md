# 🖐️ SignBank Enterprise - Gesture-Driven Smart Interaction Platform

A fully gesture-controlled web application built with React, TypeScript, and MediaPipe Hands. Navigate, authenticate, and interact using only hand gestures - no mouse or keyboard required!

## ✨ Features

- 🎯 **Full Gesture Control**: Navigate entire application using hand gestures
- 🔐 **Gesture Authentication**: Login with gesture-based passwords
- 📊 **Real-time Detection**: MediaPipe Hands for accurate hand tracking
- 🎨 **Visual Feedback**: Live hand landmark overlay and gesture labels
- 🚀 **No Backend Required**: Fully functional with mock database
- 📱 **Responsive Design**: Works on desktop and laptop with webcam
- 🔄 **Dynamic Mappings**: Admin-configurable gesture-command mappings
- 📈 **Analytics Dashboard**: Track gesture usage and interactions

## 🎮 Supported Gestures

### Navigation (1-5 Fingers)
- ☝️ **One Finger** - First option
- ✌️ **Two Fingers** - Second option
- 🤌 **Three Fingers** - Third option
- 🤘 **Four Fingers** - Fourth option
- 🖐️ **Open Palm** - Fifth option

### Actions
- 👍 **Thumbs Up** - Submit/Confirm
- 👎 **Thumbs Down** - Backspace/Delete
- 👊 **Fist** - Back/Logout
- 🤘 **Rock** - Switch Field
- 👌 **OK** - Select/OK

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Modern browser (Chrome, Edge, Firefox)
- Webcam

### Installation

```bash
# Navigate to project directory
cd Frontend/my-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` and allow camera access when prompted.

## 📖 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Getting started guide
- **[GESTURE_GUIDE.md](./GESTURE_GUIDE.md)** - Comprehensive technical documentation
- **[GESTURE_REFERENCE.md](./GESTURE_REFERENCE.md)** - Quick gesture reference card
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Implementation details

## 🎯 Demo Accounts

### Admin (Traditional Login)
- Username: `admin`
- Password: `admin123`
- Access: Full platform management

### Operator (Gesture Login)
- User ID: `1111` (show 1 finger four times)
- Password: Gesture sequence (e.g., ☝️✌️🤌)
- Access: Operator dashboard and balance

### Viewer (Gesture Login)
- User ID: `2111`
- Password: Gesture sequence
- Access: View logs and analytics

## 🏗️ Project Structure

```
Frontend/my-app/
├── src/
│   ├── components/
│   │   ├── GestureCamera/          # Camera with gesture overlay
│   │   ├── Layout/                 # Layout components
│   │   └── ui/                     # UI components (Modal, etc.)
│   ├── hooks/
│   │   ├── useGestureControl.ts    # Core gesture detection
│   │   └── useGlobalGestureNav.ts  # Gesture navigation helper
│   ├── pages/
│   │   ├── admin/                  # Admin pages
│   │   ├── auth/                   # Authentication pages
│   │   ├── operator/               # Operator pages
│   │   └── viewer/                 # Viewer pages
│   ├── context/                    # React contexts (Auth, Data)
│   ├── db/                         # Mock database
│   └── routes/                     # Route protection
├── vision/
│   └── HandTracker.js              # Original gesture logic
├── index.html                      # MediaPipe CDN scripts
└── Documentation files
```

## 🎨 Key Components

### GestureCamera
Reusable camera component with hand tracking overlay:
```typescript
<GestureCamera onGesture={handleGesture} />
```

### useGestureControl Hook
Core gesture detection with MediaPipe integration:
```typescript
const { handleGesture } = useGestureControl(videoRef, canvasRef, {
  onGesture: (evt) => console.log(evt),
  enabled: true
});
```

### useGlobalGestureNav Hook
Simplified gesture-to-action mapping:
```typescript
const buttons = [
  { id: 'action1', gestureId: 'G001', action: () => navigate('/page1'), label: 'Page 1' },
  { id: 'back', gestureType: 'FIST', action: () => goBack(), label: 'Back' }
];
const { handleGesture } = useGlobalGestureNav({ buttons });
```

## 🔧 Technology Stack

- **Frontend**: React 19, TypeScript
- **Routing**: React Router v7
- **Gesture Detection**: MediaPipe Hands (CDN)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Styling**: CSS Modules

## 📊 Features by Role

### Admin
- Manage users, gestures, commands, pages
- Configure gesture-command mappings
- View platform analytics
- Full gesture navigation

### Operator
- Gesture-based authentication
- Dynamic command execution via gestures
- Check balance
- Logout via fist gesture

### Viewer
- Gesture-based authentication
- View interaction logs
- View personal analytics
- Gesture navigation

## 🎯 Gesture Detection Flow

```
Camera Capture
    ↓
MediaPipe Hands Processing
    ↓
Hand Landmark Extraction
    ↓
Gesture Classification
    ↓
Buffer & Debounce (5/7 frames)
    ↓
Cooldown Check (1200ms)
    ↓
Event Emission
    ↓
Action Execution
```

## 🔒 Security Features

- Role-based access control
- Protected routes
- Gesture-based authentication
- Session management
- Password status tracking

## 📈 Analytics

- Total interactions tracking
- Success/failure rates
- Gesture usage statistics
- Command execution logs
- User-specific analytics

## 🎨 UI/UX Features

- Live gesture detection feedback
- Hand landmark visualization
- Gesture hints on interactive elements
- Smooth transitions
- Responsive design
- Visual status indicators

## 🧪 Testing

```bash
# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Firefox 88+
- ⚠️ Safari (limited WebRTC support)

## 📝 Development Notes

### MediaPipe Integration
MediaPipe Hands is loaded via CDN in `index.html`. No npm package installation required.

### Mock Database
The application uses a mock database (`src/db/store.ts`) with localStorage persistence. No backend server needed.

### Gesture Configuration
Gestures are configurable through the Admin interface. Mappings are stored in the mock database.

## 🚧 Known Limitations

- Requires webcam access
- Works best with good lighting
- Desktop/laptop only (mobile support limited)
- Single-hand gestures (multi-hand in development)

## 🔮 Future Enhancements

- [ ] Custom gesture training
- [ ] Multi-hand gesture combinations
- [ ] Gesture macros/sequences
- [ ] Voice feedback for accessibility
- [ ] Mobile device support
- [ ] Gesture sensitivity settings
- [ ] Advanced gesture analytics
- [ ] Backend integration
- [ ] Real-time collaboration

## 🤝 Contributing

This is a demonstration project. For production use:
1. Replace mock database with real backend
2. Add proper authentication/authorization
3. Implement data persistence
4. Add comprehensive error handling
5. Optimize gesture detection performance

## 📄 License

This project is for demonstration purposes.

## 🙏 Acknowledgments

- MediaPipe Hands by Google
- React team
- Vite team
- All open-source contributors

## 📞 Support

For issues or questions:
1. Check documentation files
2. Review gesture reference card
3. Inspect browser console for errors
4. Verify camera permissions

## 🎓 Learning Resources

- [MediaPipe Hands Documentation](https://google.github.io/mediapipe/solutions/hands.html)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Built with ❤️ using React, TypeScript, and MediaPipe**

**Version**: 1.0.0  
**Last Updated**: March 27, 2026

🖐️ **Start gesturing and enjoy the future of interaction!**
