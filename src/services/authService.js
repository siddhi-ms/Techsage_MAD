/**
 * Authentication Service
 * Handles Firebase Auth operations (Email/Password)
 * Uses modular Firebase SDK
 */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth'
import { auth, db } from '../firebase/firebaseConfig'
import { doc, setDoc, getDoc } from 'firebase/firestore'

/**
 * Enable persistent login
 */
export const enablePersistence = async () => {
  try {
    await setPersistence(auth, browserLocalPersistence)
  } catch (error) {
    console.error('Persistence error:', error)
  }
}

/**
 * Sign up new user with email and password
 * Also creates user document in Firestore
 */
export const signUpUser = async (email, name, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const userId = userCredential.user.uid

    // Create user document in Firestore
    await setDoc(doc(db, 'users', userId), {
      userId,
      email,
      name,
      role: 'student', // Default role
      profileImage: null,
      enrolledSubjects: [],
      totalQuizzesAttempted: 0,
      averageScore: 0,
      highestScore: 0,
      createdAt: new Date(),
      lastLogin: new Date(),
      isActive: true,
    })

    return { success: true, userId, user: userCredential.user }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

/**
 * Sign in user with email and password
 */
export const signInUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    
    // Update last login
    const userId = userCredential.user.uid
    await setDoc(
      doc(db, 'users', userId),
      { lastLogin: new Date() },
      { merge: true }
    )

    return { success: true, userId, user: userCredential.user }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

/**
 * Sign out current user
 */
export const signOutUser = async () => {
  try {
    await signOut(auth)
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

/**
 * Get current user info from Firestore
 */
export const getCurrentUser = async (userId) => {
  try {
    if (!userId) return null
    const userDoc = await getDoc(doc(db, 'users', userId))
    return userDoc.exists() ? userDoc.data() : null
  } catch (error) {
    console.error('Error fetching user:', error)
    return null
  }
}

/**
 * Subscribe to auth state changes
 */
export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, callback)
}
