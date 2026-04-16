# 🎯 TECHSAGE - QUICK REFERENCE CARD

## 📍 PROJECT LOCATION
```
/Users/geetahasani/Desktop/MAD_MPR
```

---

## 🚀 GET STARTED IN 3 COMMANDS

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env
# Then add your Firebase credentials

# 3. Start dev server
npm run dev
```

**Then open:** http://localhost:5173

---

## 📂 KEY FILES STRUCTURE

```
src/
├── pages/              # 7 page components
├── components/         # 7 UI components  
├── services/           # 6 Firebase service files
├── contexts/           # 2 state providers
├── data/               # Mock data (15 questions)
├── firebase/           # Firebase config
├── routes/             # Route definitions
└── styles/             # Tailwind + global styles
```

---

## 🎓 TEST THE APP

### Student Flow
1. Signup with email/password (student role)
2. Browse subjects on dashboard
3. Start a quiz
4. Answer questions with timer
5. Submit and view results

### Admin Flow
1. Signup as admin
2. Go to admin dashboard
3. Click "Add New Question"
4. Fill form and submit

---

## 🔥 FIREBASE SETUP

### Manual Steps
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create project: `TECHSAGE`
3. Enable Firestore (test mode)
4. Enable Authentication (Email/Password)
5. Copy web app credentials to `.env`

### Firestore Collections (optional)
Create these empty collections:
- `users`
- `subjects`
- `quizzes`
- `questions`
- `quiz_attempts`
- `quiz_results`
- `app_settings`
- `admin_activity`

*App works with mock data until collections exist*

---

## 📦 BUILD & DEPLOY

### Build
```bash
npm run build
```

### Deploy to Firebase
```bash
firebase deploy
```

### Deploy to Vercel
```bash
vercel
```

### Deploy to Netlify
```bash
netlify deploy
```

---

## 📊 DATA OVERVIEW

### 15 Mock Questions
- 5 JavaScript questions
- 5 React questions  
- 5 CSS questions

### 3 Quizzes
- JavaScript Variables & Types (15 min, 5 questions)
- React Hooks & State Mgmt (20 min, 5 questions)
- CSS Flexbox Mastery (15 min, 5 questions)

### 3 Subjects
- JavaScript Fundamentals (JS101)
- React Basics (REACT101)
- Web Design (DESIGN101)

---

## 🔧 DEVELOPMENT COMMANDS

```bash
# Dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 📚 DOCUMENTATION

| File | Purpose |
|------|---------|
| `QUICKSTART.md` | 5-min setup |
| `IMPLEMENTATION_GUIDE.md` | Detailed guide |
| `FIREBASE_SETUP.md` | Firebase steps |
| `DEPLOYMENT_SUMMARY.md` | Full summary |
| `COMPLETION_CHECKLIST.md` | What's built |

---

## 🎨 THEME COLORS

```css
Primary Purple:    #9333ea
Dark Background:   #0f0f1e
Dark Elevated:     #1a1a2e
Cyan Accent:       #00e5ff
Pink Accent:       #ff006e
Lime Success:      #00ff41
```

---

## 🔐 AUTHENTICATION

**Test Credentials (after signup):**
```
Email: student@example.com
Password: password123
Role: student

Email: admin@example.com
Password: password123
Role: admin
```

---

## 🐛 COMMON ISSUES & FIXES

### "Cannot find module" error
```bash
npm install
```

### Environment variables not loading
- Restart dev server
- Check `.env` file exists in root
- Variable names must start with `VITE_`

### Firebase "Permission denied"
- Check Firestore is in test mode
- Check security rules allow reads/writes
- Restart dev server

### Quiz timer not working
- Check browser console for errors
- Test in different browser
- Ensure Firebase initialized

---

## 📱 FEATURES CHECKLIST

### Student
- ✅ Signup/Login
- ✅ Browse subjects
- ✅ Take quizzes
- ✅ Timer countdown
- ✅ View results
- ✅ Review answers
- ✅ Logout

### Admin
- ✅ Signup/Login as admin
- ✅ Dashboard stats
- ✅ Add questions
- ✅ Form validation
- ✅ Logout

### Technical
- ✅ Firebase Auth
- ✅ Protected routes
- ✅ Firestore-ready
- ✅ PWA ready
- ✅ Mobile responsive
- ✅ Dark theme

---

## 💾 ENVIRONMENT TEMPLATE

```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

## 🎯 NEXT STEPS

1. **Review** `QUICKSTART.md` (5 min)
2. **Setup** Firebase project (10 min)  
3. **Add** credentials to `.env` (2 min)
4. **Run** `npm install && npm run dev` (5 min)
5. **Test** student & admin flows (10 min)
6. **Deploy** to hosting (varies)

---

## 📞 HELP RESOURCES

- Firebase Docs: https://firebase.google.com/docs
- React Docs: https://react.dev
- Tailwind: https://tailwindcss.com
- Vite Guide: https://vitejs.dev
- React Router: https://reactrouter.com

---

## ✨ YOU'RE ALL SET!

Everything is built, documented, and ready to go.

**Just add your Firebase credentials and start building!** 🚀

---

## 📝 QUICK NOTES

- App works with mock data (no Firebase needed initially)
- All field names match Firestore schema exactly
- Services have TODO comments for Firebase migration
- Zero code breaking when switching to Firebase
- PWA installable on all devices
- Mobile-first design optimized for small screens

---

**Happy Building! 🎉**
