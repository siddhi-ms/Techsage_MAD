/**
 * Quiz Results Service
 * Manages quiz result calculation and storage
 * Collection: quiz_results
 * 
 * Results store:
 * - Score and percentage
 * - Correct/wrong counts
 * - Time taken
 * - Per-question breakdown
 * - Submission timestamp
 */

import { collection, addDoc, getDoc, doc, query, where, getDocs } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'
import { calculateQuizResult } from '../utils/quizHelpers'

/**
 * Calculate and store quiz result
 * Used when student submits a quiz
 * 
 * Now uses the helper function to calculate properly
 */
export const calculateAndSubmitResult = async (resultData) => {
  try {
    const {
      attemptId,
      quizId,
      userId,
      subjectId,
      selectedQuestions,
      studentAnswers,
      timeLimitSeconds,
      timeRemaining,
    } = resultData

    if (!selectedQuestions || selectedQuestions.length === 0) {
      console.warn('[resultService] calculateAndSubmitResult called with no questions')
      return { success: false, error: 'No questions provided' }
    }

    console.log('[resultService] Calculating result using quizHelpers...')

    // Use the helper function to calculate result
    const calculatedResult = calculateQuizResult({
      attemptId,
      quizId,
      subjectId,
      userId,
      selectedQuestions,
      studentAnswers,
      timeLimitSeconds,
      timeRemaining,
    })

    if (!calculatedResult) {
      return { success: false, error: 'Failed to calculate result' }
    }

    console.log(`[resultService] Storing result: ${calculatedResult.correctAnswers}/${calculatedResult.totalQuestions} correct, ${calculatedResult.percentage}%`)

    const docRef = await addDoc(collection(db, 'quiz_results'), calculatedResult)
    
    console.log(`[resultService] Result stored. ID: ${docRef.id}`)
    
    return {
      success: true,
      resultId: docRef.id,
      result: {
        ...calculatedResult,
        resultId: docRef.id,
      },
    }
  } catch (error) {
    console.error(`[resultService] Error calculating result: ${error.message}`)
    return { success: false, error: error.message }
  }
}

/**
 * Get quiz result by ID
 */
export const getResultById = async (resultId) => {
  try {
    if (!resultId) {
      console.warn('[resultService] getResultById called with empty resultId')
      return null
    }

    console.log(`[resultService] Fetching result: ${resultId}`)
    const docSnap = await getDoc(doc(db, 'quiz_results', resultId))

    if (!docSnap.exists()) {
      console.warn(`[resultService] Result not found: ${resultId}`)
      return null
    }

    const result = {
      id: docSnap.id,
      resultId: docSnap.id,
      ...docSnap.data(),
    }

    console.log(`[resultService] Retrieved result`)
    return result
  } catch (error) {
    console.error(`[resultService] Error fetching result: ${error.message}`)
    return null
  }
}

/**
 * Get user's quiz results
 * Returns all quiz results for a specific user
 */
export const getUserQuizResults = async (userId) => {
  try {
    if (!userId) {
      console.warn('[resultService] getUserQuizResults called with empty userId')
      return []
    }

    const q = query(
      collection(db, 'quiz_results'),
      where('userId', '==', userId)
    )

    console.log(`[resultService] Fetching results for user: ${userId}`)
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      console.log(`[resultService] No results found for user`)
      return []
    }

    const results = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      resultId: docSnap.id,
      ...docSnap.data(),
    }))

    console.log(`[resultService] Found ${results.length} results for user`)
    return results
  } catch (error) {
    console.error(`[resultService] Error fetching user results: ${error.message}`)
    return []
  }
}

/**
 * Get results for a specific quiz
 */
export const getQuizResults = async (quizId) => {
  try {
    if (!quizId) {
      console.warn('[resultService] getQuizResults called with empty quizId')
      return []
    }

    const q = query(
      collection(db, 'quiz_results'),
      where('quizId', '==', quizId)
    )

    console.log(`[resultService] Fetching results for quiz: ${quizId}`)
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      console.log(`[resultService] No results found for quiz`)
      return []
    }

    const results = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      resultId: docSnap.id,
      ...docSnap.data(),
    }))

    console.log(`[resultService] Found ${results.length} results for quiz`)
    return results
  } catch (error) {
    console.error(`[resultService] Error fetching quiz results: ${error.message}`)
    return []
  }
}

export default {
  calculateAndSubmitResult,
  getResultById,
  getUserQuizResults,
  getQuizResults,
}
