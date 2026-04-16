# TECHSAGE - Mobile-First PWA Quiz Platform

A production-ready starter project for building a tech quiz platform with mobile-first design, PWA capabilities, Firebase backend, and scalable architecture.

## 🎯 Project Overview

TECHSAGE is a fully scaffolded React + Vite PWA designed for tech knowledge assessment. This is the **foundation setup** - ready for implementing student and admin flows, quiz system, and Firebase integration.

## 🏗️ Project Structure

```
src/
├── assets/              # Static assets (images, icons)
├── components/          # Reusable React components
├── pages/               # Page components (all routes)
├── layouts/             # Layout wrappers
├── firebase/            # Firebase configuration & initialization
├── services/            # Business logic & API services
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── data/                # Mock data (aligned with Firestore schema)
├── styles/              # Global CSS (Tailwind)
├── routes/              # React Router configuration
├── App.jsx              # Main app component
└── main.jsx             # App entry point

public/
├── manifest.json        # PWA manifest
└── icons/               # PWA icons (192x192, 512x512)
```

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore, Auth, Storage)
- **PWA**: vite-plugin-pwa
- **Routing**: React Router v6
- **Language**: JavaScript (no TypeScript)

## ⚙️ Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Firebase Setup

Firebase configuration is initialized in `src/firebase/firebaseConfig.js`. Update with your project credentials from Firebase Console.

## 🎨 Design System (TECHSAGE Theme)

### Colors
- **Background**: `#0f0f1e` (dark-950)
- **Elevated**: `#1a1a2e` (dark-900)
- **Cards**: `#16213e` (dark-800)
- **Primary**: Purple/Violet gradient (`#9333ea` → `#7e22ce`)
- **Accent**: Cyan (`#00e5ff`), Pink (`#ff006e`), Lime (`#00ff41`)

### Components
- Custom Tailwind components in `src/styles/index.css`
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary action button
- `.card` - Card container
- `.input-field` - Form input
- `.mobile-container` - Mobile-first wrapper

## 📱 PWA Features

The app is configured as a PWA with:
- Installable on mobile and desktop
- Service worker auto-registration
- Offline capability structure (ready for implementation)
- Dark theme optimized manifest
- Custom splash screens and icons

To test PWA installation:
1. Run `npm run dev`
2. Open DevTools → Application → Manifest
3. Look for "Install app" prompt on mobile browser

## 📦 Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint (if configured)
```

## 🗂️ Mock Data Structure

All mock data in `src/data/` is structured to match your future Firestore schema:

- **subjects.js**: Quiz subjects and categories
- **quizzes.js**: Quiz metadata (difficulty, time limit, questions count)
- **questions.js**: Question objects with options and correct answers

## 🛣️ Routes (Ready for Implementation)

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | SplashPage | Landing/intro screen |
| `/role` | RoleSelectionPage | Student vs Admin choice |
| `/student` | StudentDashboardPage | Browse quizzes |
| `/quiz/:quizId` | QuizPage | Take quiz interface |
| `/result/:attemptId` | ResultReviewPage | View results & feedback |
| `/admin` | AdminDashboardPage | Admin hub |
| `/admin/add-question` | AddQuestionPage | Create questions |

## 🔐 Firebase Services (Placeholders)

The `src/services/` folder is prepared for:
- Auth service (student/admin login)
- Quiz service (fetch, create, update)
- Question service (CRUD operations)
- User service (profile management)
- Result service (score tracking)

## 📝 Next Steps

This setup is ready for:
1. **Authentication**: Implement Firebase Auth in `/firebase`
2. **Student Flow**: Build quiz taking & result review
3. **Admin Flow**: Question/quiz management interface
4. **Data Binding**: Connect mock data to Firestore
5. **Offline Support**: Add service worker logic
6. **Deployment**: Deploy to Firebase Hosting

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [React Router](https://reactrouter.com)
- [PWA Documentation](https://web.dev/progressive-web-apps/)

## 📄 License

This project is open source and available under the MIT License.

---

**Status**: Foundation setup complete ✅  
**Ready for**: Feature implementation  
**Last Updated**: April 2026

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
