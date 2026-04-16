/**
 * Quiz Service
 * Manages quiz data from Firestore
 * Collections: quizzes
 */

import { collection, query, where, getDocs, getDoc, doc } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'

/**
 * Get all quizzes for a specific subject
 * Filters: subjectId == selectedSubjectId, isActive == true, isDeleted == false
 * Returns: Array of quiz objects with id and all Firestore fields
 */
export const getQuizzesBySubject = async (subjectId) => {
  try {
    if (!subjectId) {
      console.warn('[quizService] getQuizzesBySubject called with empty subjectId')
      return []
    }

    const q = query(
      collection(db, 'quizzes'),
      where('subjectId', '==', subjectId),
      where('isActive', '==', true),
      where('isDeleted', '==', false)
    )

    console.log(`[quizService] Fetching quizzes for subject: ${subjectId}`)
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      console.warn(`[quizService] No quizzes found for subject: ${subjectId}`)
      return []
    }

    const quizzes = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      quizId: docSnap.data().quizId,
      subjectId: docSnap.data().subjectId,
      title: docSnap.data().title,
      description: docSnap.data().description,
      difficulty: docSnap.data().difficulty,
      totalQuestions: docSnap.data().totalQuestions,
      totalMarks: docSnap.data().totalMarks,
      timeLimitSeconds: docSnap.data().timeLimitSeconds,
      createdBy: docSnap.data().createdBy,
      isActive: docSnap.data().isActive,
      isDeleted: docSnap.data().isDeleted,
    }))

    console.log(`[quizService] Found ${quizzes.length} quizzes for subject`)
    return quizzes
  } catch (error) {
    console.error(`[quizService] Error fetching quizzes: ${error.message}`)
    return []
  }
}

/**
 * Get single quiz by quizId field
 * Note: Uses quizId field, not document ID
 */
export const getQuizById = async (quizId) => {
  try {
    if (!quizId) {
      console.warn('[quizService] getQuizById called with empty quizId')
      return null
    }

    const q = query(
      collection(db, 'quizzes'),
      where('quizId', '==', quizId)
    )

    console.log(`[quizService] Fetching quiz by quizId: ${quizId}`)
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      console.warn(`[quizService] Quiz not found: ${quizId}`)
      return null
    }

    const docSnap = snapshot.docs[0]
    const quiz = {
      id: docSnap.id,
      quizId: docSnap.data().quizId,
      subjectId: docSnap.data().subjectId,
      title: docSnap.data().title,
      description: docSnap.data().description,
      difficulty: docSnap.data().difficulty,
      totalQuestions: docSnap.data().totalQuestions,
      totalMarks: docSnap.data().totalMarks,
      timeLimitSeconds: docSnap.data().timeLimitSeconds,
      createdBy: docSnap.data().createdBy,
    }

    console.log(`[quizService] Found quiz: ${quiz.title}`)
    return quiz
  } catch (error) {
    console.error(`[quizService] Error fetching quiz: ${error.message}`)
    return null
  }
}

/**
 * Get all active quizzes across all subjects (admin dashboard)
 * Filters: isActive == true, isDeleted == false
 */
export const getAllQuizzes = async () => {
  try {
    const q = query(
      collection(db, 'quizzes'),
      where('isActive', '==', true),
      where('isDeleted', '==', false)
    )

    console.log('[quizService] Fetching all active quizzes (admin)')
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      console.warn('[quizService] No active quizzes found')
      return []
    }

    const quizzes = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      quizId: docSnap.data().quizId,
      subjectId: docSnap.data().subjectId,
      title: docSnap.data().title,
      description: docSnap.data().description,
      difficulty: docSnap.data().difficulty,
      totalQuestions: docSnap.data().totalQuestions,
      totalMarks: docSnap.data().totalMarks,
      timeLimitSeconds: docSnap.data().timeLimitSeconds,
      createdBy: docSnap.data().createdBy,
    }))

    console.log(`[quizService] Found ${quizzes.length} active quizzes`)
    return quizzes
  } catch (error) {
    console.error(`[quizService] Error fetching all quizzes: ${error.message}`)
    return []
  }
}

export default {
  getQuizzesBySubject,
  getQuizById,
  getAllQuizzes,
}
