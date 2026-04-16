# 🚀 QUICK START GUIDE

Get TECHSAGE running in 5 minutes.

## 1️⃣ Install Dependencies
```bash
npm install
```

## 2️⃣ Create Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create new project named "TECHSAGE"
3. Enable Firestore Database (test mode)
4. Enable Authentication (Email/Password)
5. Copy credentials from Project Settings

## 3️⃣ Setup Environment
```bash
cp .env.example .env
# Edit .env and paste Firebase credentials
```

**Your `.env` should look like:**
```
VITE_FIREBASE_API_KEY=AIzaSyC...
VITE_FIREBASE_AUTH_DOMAIN=techsage-abc.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=techsage-abc
VITE_FIREBASE_STORAGE_BUCKET=techsage-abc.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

## 4️⃣ Run Development Server
```bash
npm run dev
```

Open browser at: **http://localhost:5173**

## 5️⃣ Test the App
- **Student**: Sign up → Choose subject → Take quiz → View results
- **Admin**: Sign up as admin → Add question → View dashboard

---

## 📁 Create Firestore Collections (Optional)

In Firestore console, create these empty collections:
- `users`
- `subjects` 
- `quizzes`
- `questions`
- `quiz_attempts`
- `quiz_results`
- `app_settings`
- `admin_activity`

*(App works with mock data until collections exist)*

---

## 🎯 Key Features

✅ Signup/Signin with email  
✅ Role-based access (student/admin)  
✅ Browse subjects and quizzes  
✅ Interactive quiz with timer  
✅ Detailed result review  
✅ Admin can add questions  
✅ Mobile-first UI  
✅ Dark futuristic theme  

---

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Deploy to Firebase
firebase deploy

# Or Vercel
vercel

# Or Netlify
netlify deploy
```

---

## 🆘 Need Help?

See **IMPLEMENTATION_GUIDE.md** for detailed documentation.

---

**You're all set! 🎉**
