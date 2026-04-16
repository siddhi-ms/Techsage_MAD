/**
 * Question Service
 * Manages questions data from Firestore
 * Collections: questions
 * 
 * IMPORTANT: Questions are identified by subjectId, NOT quizId
 * Questions are filtered by subject, not by individual quiz
 */

import { collection, query, where, getDocs, getDoc, doc, addDoc } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'

/**
 * Get questions by SUBJECT ID (primary method)
 * THIS is the correct way to fetch questions for a quiz
 * Questions belong to a subject, and quizzes select from those questions
 * 
 * Filters: subjectId == subjectId, isActive == true, isDeleted == false
 * Returns: Array of question objects with id and all Firestore fields
 */
export const getQuestionsBySubject = async (subjectId) => {
  try {
    if (!subjectId) {
      console.warn('[questionService] getQuestionsBySubject called with empty subjectId')
      return []
    }

    const q = query(
      collection(db, 'questions'),
      where('subjectId', '==', subjectId),
      where('isActive', '==', true),
      where('isDeleted', '==', false)
    )

    console.log(`[questionService] Fetching questions for subject: ${subjectId}`)
    const snapshot = await getDocs(q)

    if (snapshot.empty) {
      console.warn(`[questionService] No questions found for subject: ${subjectId}`)
      return []
    }

    const questions = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      questionText: docSnap.data().questionText,
      options: docSnap.data().options ?? [],
      correctOptionIndex: docSnap.data().correctOptionIndex,
      explanation: docSnap.data().explanation ?? '',
      marks: docSnap.data().marks ?? 1,
      difficulty: docSnap.data().difficulty ?? 'easy',
      subjectId: docSnap.data().subjectId,
      createdBy: docSnap.data().createdBy,
      isActive: docSnap.data().isActive,
      isDeleted: docSnap.data().isDeleted,
    }))

    console.log(`[questionService] Found ${questions.length} active questions for subject`)
    return questions
  } catch (error) {
    console.error(`[questionService] Error fetching questions by subject: ${error.message}`)
    return []
  }
}

/**
 * Get questions by specific question IDs
 * Used when resuming a quiz attempt that has specific questionIds
 * 
 * Returns: Array of question objects fetched by document ID
 */
export const getQuestionsByIds = async (questionIds) => {
  try {
    if (!questionIds || questionIds.length === 0) {
      console.warn('[questionService] getQuestionsByIds called with empty questionIds')
      return []
    }

    console.log(`[questionService] Fetching ${questionIds.length} specific questions by ID`)

    // Firestore has a limit of 10 documents per "in" query
    // For simplicity, we'll fetch them one by one if needed
    const promises = questionIds.map(id =>
      getDoc(doc(db, 'questions', id))
    )

    const snapshots = await Promise.all(promises)
    
    const questions = snapshots
      .filter(docSnap => docSnap.exists())
      .map(docSnap => ({
        id: docSnap.id,
        questionText: docSnap.data().questionText,
        options: docSnap.data().options ?? [],
        correctOptionIndex: docSnap.data().correctOptionIndex,
        explanation: docSnap.data().explanation ?? '',
        marks: docSnap.data().marks ?? 1,
        difficulty: docSnap.data().difficulty ?? 'easy',
        subjectId: docSnap.data().subjectId,
        createdBy: docSnap.data().createdBy,
      }))

    console.log(`[questionService] Retrieved ${questions.length} questions by ID`)
    return questions
  } catch (error) {
    console.error(`[questionService] Error fetching questions by IDs: ${error.message}`)
    return []
  }
}

/**
 * Get single question by document ID
 */
export const getQuestionById = async (questionId) => {
  try {
    if (!questionId) {
      console.warn('[questionService] getQuestionById called with empty questionId')
      return null
    }

    const docSnap = await getDoc(doc(db, 'questions', questionId))

    if (!docSnap.exists()) {
      console.warn(`[questionService] Question not found: ${questionId}`)
      return null
    }

    const question = {
      id: docSnap.id,
      questionText: docSnap.data().questionText,
      options: docSnap.data().options ?? [],
      correctOptionIndex: docSnap.data().correctOptionIndex,
      explanation: docSnap.data().explanation ?? '',
      marks: docSnap.data().marks ?? 1,
      difficulty: docSnap.data().difficulty ?? 'easy',
      subjectId: docSnap.data().subjectId,
      createdBy: docSnap.data().createdBy,
    }

    console.log(`[questionService] Found question: ${question.questionText.substring(0, 50)}...`)
    return question
  } catch (error) {
    console.error(`[questionService] Error fetching question: ${error.message}`)
    return null
  }
}

/**
 * Get questions by QUIZ ID (deprecated approach)
 * NOTE: This is kept for compatibility but should not be used
 * Questions should be filtered by subjectId, not quizId
 * Quiz objects specify which subject they belong to
 */
export const getQuestionsByQuiz = async (quizId) => {
  console.warn('[questionService] getQuestionsByQuiz is deprecated. Use getQuestionsBySubject instead.')
  console.warn('[questionService] Quizzes are linked to subjects, not to collections of questions')
  return []
}

/**
 * Add new question (Admin)
 */
export const addQuestion = async (questionData) => {
  try {
    const finalData = {
      ...questionData,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
      isDeleted: false,
    }

    console.log(`[questionService] Adding new question for subject: ${questionData.subjectId}`)

    const docRef = await addDoc(collection(db, 'questions'), finalData)
    
    console.log(`[questionService] Question created successfully. ID: ${docRef.id}`)
    return { success: true, questionId: docRef.id }
  } catch (error) {
    console.error(`[questionService] Error adding question: ${error.message}`)
    return { success: false, error: error.message }
  }
}

export default {
  getQuestionsByQuiz,
  getQuestionsBySubject,
  getQuestionById,
  addQuestion,
}
