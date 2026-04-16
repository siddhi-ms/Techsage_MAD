# TECHSAGE Project Setup Instructions

**Project**: Mobile-First PWA Quiz Platform  
**Status**: Foundation Setup Complete  
**Version**: 1.0.0  

## Overview

This is the TECHSAGE project - a production-ready starter for building a mobile-first quiz platform with React, Vite, Tailwind CSS, Firebase, and PWA capabilities.

## Project Architecture

### Folder Structure
- `src/` - All source code
- `src/pages/` - Route page components (7 main routes)
- `src/components/` - Reusable UI components (to be built)
- `src/firebase/` - Firebase initialization and config
- `src/services/` - Business logic layer (Auth, Quiz, Questions, Results)
- `src/hooks/` - Custom React hooks
- `src/utils/` - Utility functions
- `src/data/` - Mock data (Firestore-aligned schema)
- `src/routes/` - React Router v6 configuration
- `src/styles/` - Tailwind CSS global styles
- `public/` - Static assets and PWA manifest

### Tech Stack
✅ React 18  
✅ Vite 8.0  
✅ Tailwind CSS 3  
✅ Firebase v9 (SDKv9+)  
✅ React Router v6  
✅ vite-plugin-pwa  
✅ JavaScript (no TypeScript)  

## Design System

**TECHSAGE Dark Futuristic Theme**:
- Dark backgrounds (#0f0f1e)
- Purple/Violet accents (#9333ea)
- Neon glow effects
- Mobile-first responsive design
- Rounded cards with shadows

All theme colors and components defined in `tailwind.config.js` and `src/styles/index.css`.

## Firebase Configuration

**Status**: Ready for credentials  
**File**: `src/firebase/firebaseConfig.js`  
**Required**: Update `.env` with your Firebase project credentials

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## PWA Setup

**Status**: Fully configured  
**Files**: 
- `vite.config.js` - PWA plugin configuration
- `public/manifest.json` - PWA manifest
- `index.html` - PWA meta tags
- Service worker auto-registration enabled

## Routes

```
/               → SplashPage (Intro)
/role           → RoleSelectionPage (Student/Admin)
/student        → StudentDashboardPage (Browse Quizzes)
/quiz/:quizId   → QuizPage (Take Quiz)
/result/:id     → ResultReviewPage (View Results)
/admin          → AdminDashboardPage (Admin Hub)
/admin/add-q    → AddQuestionPage (Create Questions)
```

## Mock Data

All data in `src/data/` matches Firestore schema:
- `subjects.js` - Quiz categories
- `quizzes.js` - Quiz metadata
- `questions.js` - Question objects with options

## Next Phase

This foundation is ready for:
1. **Student Flow**: Quiz taking interface & result display
2. **Admin Flow**: Question/quiz management
3. **Firebase Integration**: Connect mock data to Firestore
4. **Authentication**: Implement student/admin login
5. **Offline Support**: Service worker enhancement
6. **Deployment**: Firebase Hosting setup

## Quick Commands

```bash
npm run dev        # Start dev server (port 5173)
npm run build      # Build for production
npm run preview    # Preview production build
```

## Current Status

✅ Project scaffolded  
✅ Tailwind configured with theme  
✅ Firebase config prepared  
✅ PWA setup complete  
✅ React Router configured  
✅ Mock data structure created  
✅ All 7 route pages created (empty/placeholder)  
✅ Base components structure ready  

⏳ **Next**: Build UI and implement functionality in the next step

---

**Created**: April 2026  
**Maintainer**: TECHSAGE Development Team
