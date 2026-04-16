/**
 * Subject Service
 * Manages subject data from Firestore
 * Collections: subjects
 */

import { collection, query, where, getDocs, getDoc, doc } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'

/**
 * Get all active subjects from Firestore
 * Filters: isActive == true, isDeleted == false
 * Returns: Array of subject objects with id and all Firestore fields
 */
export const getSubjects = async () => {
  try {
    const q = query(
      collection(db, 'subjects'),
      where('isActive', '==', true),
      where('isDeleted', '==', false)
    )
    
    console.log('[subjectService] Fetching subjects: isActive=true, isDeleted=false')
    const snapshot = await getDocs(q)
    
    if (snapshot.empty) {
      console.warn('[subjectService] No subjects found matching filters')
      return []
    }

    const subjects = snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      subjectId: docSnap.data().subjectId,
      subjectName: docSnap.data().subjectName,
      subjectCode: docSnap.data().subjectCode,
      description: docSnap.data().description,
      createdBy: docSnap.data().createdBy,
      isActive: docSnap.data().isActive,
      isDeleted: docSnap.data().isDeleted,
    }))

    console.log(`[subjectService] Found ${subjects.length} active subjects`)
    return subjects
  } catch (error) {
    console.error('[subjectService] Error fetching subjects:', error.message)
    return []
  }
}

/**
 * Get single subject by subjectId field
 * Note: Uses subjectId field, not document ID
 */
export const getSubjectById = async (subjectId) => {
  try {
    console.log(`[subjectService] Fetching subject by subjectId: ${subjectId}`)
    
    const q = query(
      collection(db, 'subjects'),
      where('subjectId', '==', subjectId)
    )
    
    const snapshot = await getDocs(q)
    
    if (snapshot.empty) {
      console.warn(`[subjectService] Subject not found: ${subjectId}`)
      return null
    }

    const docSnap = snapshot.docs[0]
    const subject = {
      id: docSnap.id,
      subjectId: docSnap.data().subjectId,
      subjectName: docSnap.data().subjectName,
      subjectCode: docSnap.data().subjectCode,
      description: docSnap.data().description,
      createdBy: docSnap.data().createdBy,
    }

    console.log(`[subjectService] Found subject: ${subject.subjectName}`)
    return subject
  } catch (error) {
    console.error(`[subjectService] Error fetching subject: ${error.message}`)
    return null
  }
}

export default {
  getSubjects,
  getSubjectById,
}
