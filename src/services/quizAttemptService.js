/**
 * Quiz Attempt Service
 * Manages quiz attempt creation and submission
 * Collection: quiz_attempts
 * 
 * Quiz attempts track:
 * - Which user is taking which quiz
 * - Which questions are being shown (questionIds)
 * - Student's answers as they progress
 * - Time taken and remaining
 */

import { collection, addDoc, updateDoc, getDoc, doc, query, where, getDocs } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'

/**
 * Create a new quiz attempt
 * Called when a student starts a quiz
 */
export const createQuizAttempt = async (attemptData) => {
  try {
    if (!attemptData.quizId || !attemptData.userId) {
      console.warn('[quizAttemptService] createQuizAttempt missing required fields')
      return { success: false, error: 'Missing quizId or userId' }
    }

    const finalData = {
      ...attemptData,
      startTime: new Date(),
      status: 'in_progress',
      studentAnswers: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    console.log(`[quizAttemptService] Creating quiz attempt for quiz: ${attemptData.quizId}`)

    const docRef = await addDoc(collection(db, 'quiz_attempts'), finalData)

    console.log(`[quizAttemptService] Attempt created. ID: ${docRef.id}`)
    return {
      success: true,
      attemptId: docRef.id,
      ...finalData,
    }
  } catch (error) {
    console.error(`[quizAttemptService] Error creating quiz attempt: ${error.message}`)
    return { success: false, error: error.message }
  }
}

/**
 * Update quiz attempt with student answers
 * Called after each question is answered
 */
export const updateQuizAttempt = async (attemptId, answers) => {
  try {
    if (!attemptId) {
      console.warn('[quizAttemptService] updateQuizAttempt called with empty attemptId')
      return { success: false, error: 'Missing attemptId' }
    }

    const attemptRef = doc(db, 'quiz_attempts', attemptId)

    console.log(`[quizAttemptService] Updating attempt ${attemptId} with answers`)

    await updateDoc(attemptRef, {
      studentAnswers: answers,
      updatedAt: new Date(),
    })

    console.log('[quizAttemptService] Attempt updated successfully')
    return { success: true }
  } catch (error) {
    console.error(`[quizAttemptService] Error updating quiz attempt: ${error.message}`)
    return { success: false, error: error.message }
  }
}

/**
 * Update remaining time for quiz attempt
 */
export const updateAttemptTime = async (attemptId, remainingTime) => {
  try {
    if (!attemptId) {
      console.warn('[quizAttemptService] updateAttemptTime called with empty attemptId')
      return { success: false }
    }

    const attemptRef = doc(db, 'quiz_attempts', attemptId)
    await updateDoc(attemptRef, {
      remainingTime,
      updatedAt: new Date(),
    })

    return { success: true }
  } catch (error) {
    console.error(`[quizAttemptService] Error updating time: ${error.message}`)
    return { success: false, error: error.message }
  }
}

/**
 * Submit quiz attempt (mark as completed)
 * Called when student clicks Submit or time expires
 */
export const submitQuizAttempt = async (attemptId) => {
  try {
    if (!attemptId) {
      console.warn('[quizAttemptService] submitQuizAttempt called with empty attemptId')
      return { success: false, error: 'Missing attemptId' }
    }

    const attemptRef = doc(db, 'quiz_attempts', attemptId)

    console.log(`[quizAttemptService] Submitting attempt: ${attemptId}`)

    await updateDoc(attemptRef, {
      endTime: new Date(),
      status: 'submitted',
      updatedAt: new Date(),
    })

    console.log('[quizAttemptService] Attempt submitted successfully')
    return { success: true }
  } catch (error) {
    console.error(`[quizAttemptService] Error submitting quiz attempt: ${error.message}`)
    return { success: false, error: error.message }
  }
}

/**
 * Get user's quiz attempts (for history/resume)
 */
export const getUserQuizAttempts = async (userId) => {
  try {
    if (!userId) {
      console.warn('[quizAttemptService] getUserQuizAttempts called with empty userId')
      return []
    }

    const q = query(
      collection(db, 'quiz_attempts'),
      where('userId', '==', userId)
    )

    console.log(`[quizAttemptService] Fetching attempts for user: ${userId}`)
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      console.log(`[quizAttemptService] No attempts found for user`)
      return []
    }

    const attempts = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      attemptId: docSnap.id,
      ...docSnap.data(),
    }))

    console.log(`[quizAttemptService] Found ${attempts.length} attempts`)
    return attempts
  } catch (error) {
    console.error(`[quizAttemptService] Error fetching user attempts: ${error.message}`)
    return []
  }
}

/**
 * Get specific quiz attempt (for resume/review)
 */
export const getQuizAttempt = async (attemptId) => {
  try {
    if (!attemptId) {
      console.warn('[quizAttemptService] getQuizAttempt called with empty attemptId')
      return null
    }

    const docSnap = await getDoc(doc(db, 'quiz_attempts', attemptId))

    if (!docSnap.exists()) {
      console.warn(`[quizAttemptService] Attempt not found: ${attemptId}`)
      return null
    }

    const attempt = {
      id: docSnap.id,
      attemptId: docSnap.id,
      ...docSnap.data(),
    }

    console.log(`[quizAttemptService] Retrieved attempt: ${attemptId}`)
    return attempt
  } catch (error) {
    console.error(`[quizAttemptService] Error fetching attempt: ${error.message}`)
    return null
  }
}

/**
 * Alias for getQuizAttempt (alternative name)
 */
export const getAttemptById = getQuizAttempt

export default {
  createQuizAttempt,
  updateQuizAttempt,
  updateAttemptTime,
  submitQuizAttempt,
  getUserQuizAttempts,
  getQuizAttempt,
  getAttemptById,
}
