/**
 * Quiz Helper Utilities
 * Functions for managing quiz logic: shuffling, selection, calculation
 */

/**
 * Fisher-Yates shuffle algorithm
 * Returns a new shuffled copy of the array
 */
export const shuffleArray = (array) => {
  if (!array || array.length === 0) {
    return []
  }

  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Select random questions from a pool
 * @param {Array} questions - Array of question objects
 * @param {Number} count - How many questions to select (default 10)
 * @returns {Array} - Array of selected question objects
 */
export const selectRandomQuestions = (questions, count = 10) => {
  if (!questions || questions.length === 0) {
    console.warn('[quizHelpers] selectRandomQuestions called with empty questions')
    return []
  }

  // If fewer questions than requested, return all
  const selectCount = Math.min(count, questions.length)
  
  const shuffled = shuffleArray(questions)
  const selected = shuffled.slice(0, selectCount)

  console.log(`[quizHelpers] Selected ${selected.length} questions from ${questions.length} available`)
  return selected
}

/**
 * Calculate quiz result from attempt data
 * @param {Object} params - Calculation parameters
 *   - attemptId: string
 *   - quizId: string
 *   - subjectId: string
 *   - userId: string
 *   - selectedQuestions: Array of question objects
 *   - studentAnswers: Object { questionId: selectedIndex }
 *   - timeLimitSeconds: number
 *   - timeRemaining: number (what's left)
 * @returns {Object} - Result object ready for storage
 */
export const calculateQuizResult = ({
  attemptId,
  quizId,
  subjectId,
  userId,
  selectedQuestions,
  studentAnswers,
  timeLimitSeconds,
  timeRemaining,
}) => {
  if (!selectedQuestions || selectedQuestions.length === 0) {
    console.error('[quizHelpers] calculateQuizResult: no questions provided')
    return null
  }

  let correctCount = 0
  let totalMarks = 0
  let earnedMarks = 0
  const answersDetail = []

  // Process each question
  selectedQuestions.forEach(question => {
    const marksForQuestion = question.marks || 1
    totalMarks += marksForQuestion

    const selectedIndex = studentAnswers[question.id]
    const isCorrect = selectedIndex !== undefined && selectedIndex === question.correctOptionIndex

    if (isCorrect) {
      correctCount++
      earnedMarks += marksForQuestion
    }

    // Build detailed answer record
    answersDetail.push({
      questionId: question.id,
      questionText: question.questionText,
      options: question.options || [],
      selectedIndex: selectedIndex !== undefined ? selectedIndex : null,
      correctIndex: question.correctOptionIndex,
      isCorrect,
      marksAwarded: isCorrect ? marksForQuestion : 0,
      explanation: question.explanation || '',
    })
  })

  const wrongCount = selectedQuestions.length - correctCount
  const percentage = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0
  const timeTakenSeconds = timeLimitSeconds - timeRemaining

  const result = {
    attemptId,
    quizId,
    subjectId,
    userId,
    score: earnedMarks,
    totalMarks,
    percentage,
    correctAnswers: correctCount,
    wrongAnswers: wrongCount,
    totalQuestions: selectedQuestions.length,
    timeTakenSeconds: Math.max(0, timeTakenSeconds),
    answers: answersDetail,
    submittedAt: new Date(),
    createdAt: new Date(),
  }

  console.log(`[quizHelpers] Result calculated: ${correctCount}/${selectedQuestions.length} correct, ${percentage}%`)
  return result
}

/**
 * Extract question IDs from question objects
 * @param {Array} questions - Array of question objects
 * @returns {Array} - Array of question IDs
 */
export const extractQuestionIds = (questions) => {
  if (!questions || !Array.isArray(questions)) {
    return []
  }
  return questions.map(q => q.id).filter(Boolean)
}

/**
 * Validate question data structure
 * Ensures required fields are present
 */
export const validateQuestionData = (question) => {
  if (!question) return false

  const requiredFields = ['id', 'questionText', 'options', 'correctOptionIndex']
  return requiredFields.every(field => question[field] !== undefined)
}

export default {
  shuffleArray,
  selectRandomQuestions,
  calculateQuizResult,
  extractQuestionIds,
  validateQuestionData,
}
