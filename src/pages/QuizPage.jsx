/**
 * Quiz Page
 * Interactive quiz taking interface
 */

import { useEffect, useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getQuestionsBySubject, getQuestionsByIds } from '../services/questionService'
import { getQuizById } from '../services/quizService'
import { createQuizAttempt, updateQuizAttempt, submitQuizAttempt, getAttemptById } from '../services/quizAttemptService'
import { calculateAndSubmitResult } from '../services/resultService'
import { selectRandomQuestions, extractQuestionIds } from '../utils/quizHelpers'
import Button from '../components/Button'
import Card from '../components/Card'
import QuestionCard from '../components/QuestionCard'
import Timer from '../components/Timer'
import ProgressBar from '../components/ProgressBar'

export const QuizPage = () => {
  const { user, userProfile } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { quizId } = useParams()

  const [quiz, setQuiz] = useState(location.state?.quiz || null)
  const [questions, setQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [attemptId, setAttemptId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  // Initialize quiz
  useEffect(() => {
    if (!user) {
      navigate('/role')
      return
    }

    initializeQuiz()
  }, [user, quizId, navigate])

  const initializeQuiz = async () => {
    try {
      setLoading(true)
      setError(null)
      setQuestions([]) // Clear any previous questions

      console.log('[QuizPage] ========== QUIZ INITIALIZATION START ==========')
      console.log(`[QuizPage] Route quizId: ${quizId}`)
      console.log(`[QuizPage] Passed quiz in location state: ${quiz ? 'YES' : 'NO'}`)

      // If quiz data not passed, fetch it
      let quizData = quiz
      if (!quizData) {
        console.log(`[QuizPage] Fetching quiz from Firestore by quizId: ${quizId}`)
        quizData = await getQuizById(quizId)
        
        if (!quizData) {
          throw new Error(`Quiz with ID "${quizId}" not found in Firestore`)
        }
        
        console.log(`[QuizPage] Quiz fetched successfully:`, {
          quizId: quizData.quizId,
          title: quizData.title,
          subjectId: quizData.subjectId,
          totalQuestions: quizData.totalQuestions,
        })
        setQuiz(quizData)
      } else {
        console.log(`[QuizPage] Using quiz from location state:`, {
          quizId: quizData.quizId,
          title: quizData.title,
          subjectId: quizData.subjectId,
        })
      }

      // Validate quiz has required fields
      if (!quizData.subjectId) {
        throw new Error('Quiz is missing subjectId field')
      }

      // Load questions by SUBJECT ID (not quiz ID)
      console.log(`[QuizPage] Fetching questions for subject: ${quizData.subjectId}`)
      const allQuestionsData = await getQuestionsBySubject(quizData.subjectId)

      console.log(`[QuizPage] Total questions fetch result:`, {
        count: allQuestionsData ? allQuestionsData.length : 0,
        data: allQuestionsData ? 'present' : 'null',
      })

      if (!allQuestionsData || allQuestionsData.length === 0) {
        throw new Error(`No questions found for subject: ${quizData.subjectId}. Check your Firestore data.`)
      }

      // SELECT ONLY 10 RANDOM QUESTIONS (NEW!)
      console.log(`[QuizPage] Selecting 10 random questions from ${allQuestionsData.length} total`)
      const selectedQuestions = selectRandomQuestions(allQuestionsData, 10)

      // Validate questions have required fields
      const firstQuestion = selectedQuestions[0]
      console.log(`[QuizPage] First question structure:`, {
        has_id: !!firstQuestion.id,
        has_questionText: !!firstQuestion.questionText,
        has_options: !!firstQuestion.options,
        has_correctOptionIndex: firstQuestion.correctOptionIndex !== undefined,
      })

      console.log(`[QuizPage] Loaded ${selectedQuestions.length} questions successfully (selected from ${allQuestionsData.length})`)
      setQuestions(selectedQuestions)

      // Initialize time
      const quizTime = quizData.timeLimitSeconds || 900
      console.log(`[QuizPage] Quiz time limit: ${quizTime} seconds`)
      setTimeRemaining(quizTime)

      // Extract question IDs from selected questions
      const selectedQuestionIds = extractQuestionIds(selectedQuestions)

      // Create quiz attempt
      console.log(`[QuizPage] Creating quiz attempt with ${selectedQuestionIds.length} selected question IDs...`)
      const attempt = await createQuizAttempt({
        quizId: quizData.quizId || quizData.id,
        userId: user.uid,
        subjectId: quizData.subjectId,
        questionIds: selectedQuestionIds, // Only the 10 selected!
        timeLimitSeconds: quizTime,
      })

      if (attempt.success) {
        console.log(`[QuizPage] Quiz attempt created successfully. ID: ${attempt.attemptId}`)
        setAttemptId(attempt.attemptId)
      } else {
        console.warn('[QuizPage] Failed to create quiz attempt:', attempt.error)
        console.warn('[QuizPage] Continuing without attempt ID - results may not be saved')
      }

      console.log('[QuizPage] ========== QUIZ INITIALIZATION COMPLETE ==========')
    } catch (err) {
      console.error('[QuizPage] ========== QUIZ INITIALIZATION FAILED ==========')
      console.error('[QuizPage] Error initializing quiz:', err.message)
      console.error('[QuizPage] Error details:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Timer countdown - with comprehensive guards
  useEffect(() => {
    if (loading) {
      // Don't start timer while loading
      return
    }

    if (questions.length === 0) {
      // No questions loaded yet, don't auto-submit
      return
    }

    if (quizSubmitted) {
      // Quiz already submitted, don't count down
      return
    }

    if (timeRemaining <= 0) {
      // Time expired
      console.log('[QuizPage] Time expired, auto-submitting quiz')
      if (questions.length > 0 && !quizSubmitted) {
        handleSubmitQuiz()
      }
      return
    }

    // Normal countdown
    const timer = setTimeout(() => {
      setTimeRemaining(prev => prev - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeRemaining, quizSubmitted, loading, questions.length])

  const handleSelectAnswer = (questionId, optionIndex) => {
    setAnswers(prev => {
      const newAnswers = {
        ...prev,
        [questionId]: optionIndex,
      }

      // Save to backend
      if (attemptId) {
        updateQuizAttempt(attemptId, newAnswers)
      }

      return newAnswers
    })
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleJumpToQuestion = (index) => {
    setCurrentQuestionIndex(index)
  }

  const handleSubmitQuiz = async () => {
    try {
      // Guard: ensure quiz and questions are loaded
      if (!quiz) {
        console.error('[QuizPage] Cannot submit: quiz not loaded')
        setError('Quiz data not loaded. Please refresh the page.')
        return
      }

      if (!questions || questions.length === 0) {
        console.error('[QuizPage] Cannot submit: no questions loaded')
        setError('No questions available. Cannot submit quiz.')
        return
      }

      if (loading) {
        console.warn('[QuizPage] Cannot submit: still loading')
        return
      }

      console.log('[QuizPage] Submitting quiz...')
      console.log(`[QuizPage] Quiz ID: ${quiz.quizId || quiz.id}`)
      console.log(`[QuizPage] Subject ID: ${quiz.subjectId}`)
      console.log(`[QuizPage] Questions count: ${questions.length}`)
      console.log(`[QuizPage] Answers: ${Object.keys(answers).length}`)
      console.log(`[QuizPage] Attempt ID: ${attemptId}`)

      // Mark attempt as submitted
      if (attemptId) {
        const submitResult = await submitQuizAttempt(attemptId)
        if (!submitResult.success) {
          console.warn('[QuizPage] Failed to mark attempt as submitted:', submitResult.error)
        }
      }

      // Calculate and save result
      // NOTE: Pass the SELECTED questions (10), not all subject questions
      const result = await calculateAndSubmitResult({
        attemptId,
        quizId: quiz.quizId || quiz.id,
        userId: user.uid,
        subjectId: quiz.subjectId,
        selectedQuestions: questions, // The 10 selected questions
        studentAnswers: answers,
        timeLimitSeconds: quiz.timeLimitSeconds || 900,
        timeRemaining,
      })

      if (result.success) {
        console.log(`[QuizPage] Quiz submitted successfully. Result ID: ${result.resultId}`)
        setQuizSubmitted(true)
        // Navigate to results after a short delay
        setTimeout(() => {
          navigate(`/result/${result.resultId}`, { state: { result: result.result } })
        }, 1000)
      } else {
        console.error('[QuizPage] Failed to submit quiz:', result.error)
        setError(`Failed to submit quiz: ${result.error}`)
      }
    } catch (err) {
      console.error('[QuizPage] Error submitting quiz:', err.message)
      setError(`An error occurred while submitting the quiz: ${err.message}`)
    }
  }

  if (loading) {
    return (
      <div className="mobile-container flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-purple-300 rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-400 mt-4">Loading quiz...</p>
          <p className="text-gray-500 text-xs mt-8">Fetching quiz details and questions...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mobile-container flex items-center justify-center px-6">
        <Card className="text-center p-8 space-y-4">
          <div className="text-5xl">⚠️</div>
          <h2 className="text-2xl font-bold text-white">Error Loading Quiz</h2>
          <p className="text-red-400 text-sm">{error}</p>
          <div className="text-xs text-gray-400 mt-4 p-3 bg-dark-900 rounded">
            <p>Troubleshooting:</p>
            <ul className="text-left mt-2 space-y-1">
              <li>• Check that the quiz exists in Firestore</li>
              <li>• Verify the subject has active, non-deleted questions</li>
              <li>• Open browser console for detailed logs</li>
            </ul>
          </div>
          <Button
            variant="primary"
            onClick={() => navigate('/student')}
            className="mt-4"
          >
            Back to Dashboard
          </Button>
        </Card>
      </div>
    )
  }

  // Guard: Ensure questions are loaded before rendering quiz UI
  if (!quiz || questions.length === 0) {
    console.error('[QuizPage] CRITICAL: Quiz UI rendering without required data')
    console.error(`[QuizPage] quiz: ${quiz ? 'present' : 'MISSING'}`)
    console.error(`[QuizPage] questions.length: ${questions.length}`)
    return (
      <div className="mobile-container flex items-center justify-center px-6">
        <Card className="text-center p-8 space-y-4">
          <div className="text-5xl">❌</div>
          <h2 className="text-2xl font-bold text-white">Quiz Data Missing</h2>
          <p className="text-red-400">Required quiz or question data was not loaded properly.</p>
          <Button
            variant="primary"
            onClick={() => navigate('/student')}
            className="mt-4"
          >
            Back to Dashboard
          </Button>
        </Card>
      </div>
    )
  }

  if (quizSubmitted) {
    return (
      <div className="mobile-container flex items-center justify-center px-6">
        <Card className="text-center p-8 space-y-4">
          <div className="text-5xl">✅</div>
          <h2 className="text-2xl font-bold text-white">Quiz Submitted!</h2>
          <p className="text-gray-400">Calculating your results...</p>
        </Card>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const isAnswered = answers[currentQuestion?.id] !== undefined
  const answeredCount = Object.keys(answers).length

  return (
    <div className="mobile-container px-6 py-8 overflow-y-auto bg-gradient-to-b from-base to-dark-950 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-dark-950 px-6 -mx-6 -mt-8 mb-8 pt-8 pb-4 border-b border-dark-700 space-y-3">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white truncate">{quiz?.title}</h1>
          <Timer timeRemaining={timeRemaining} isLow={timeRemaining < 60} />
        </div>
        <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
        <div className="text-xs text-gray-400">
          Answered: <span className="text-purple-400 font-semibold">{answeredCount}/{questions.length}</span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1">
        {currentQuestion && (
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={answers[currentQuestion.id]}
            onSelectAnswer={(optionIndex) => handleSelectAnswer(currentQuestion.id, optionIndex)}
            showResult={false}
          />
        )}
      </div>

      {/* Question Navigator */}
      <div className="mt-8 mb-6 bg-dark-800 rounded-2xl p-4">
        <p className="text-xs text-gray-400 mb-3 font-semibold">QUICK NAVIGATE</p>
        <div className="grid grid-cols-5 gap-2">
          {questions.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => handleJumpToQuestion(idx)}
              className={`py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                idx === currentQuestionIndex
                  ? 'bg-purple-500 text-white'
                  : answers[q.id] !== undefined
                  ? 'bg-green-500/30 text-green-400 border border-green-500'
                  : 'bg-dark-900 text-gray-400 hover:bg-dark-700'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 mb-6">
        <Button
          variant="secondary"
          onClick={handlePrevQuestion}
          disabled={currentQuestionIndex === 0}
          className="flex-1"
        >
          ← Previous
        </Button>

        {currentQuestionIndex === questions.length - 1 ? (
          <Button
            variant="primary"
            onClick={handleSubmitQuiz}
            className="flex-1"
          >
            Submit Quiz
          </Button>
        ) : (
          <Button
            variant="primary"
            onClick={handleNextQuestion}
            disabled={currentQuestionIndex === questions.length - 1}
            className="flex-1"
          >
            Next →
          </Button>
        )}
      </div>

      {/* Submit Warning */}
      {answeredCount < questions.length && (
        <Card className="p-4 border-l-4 border-yellow-500 bg-yellow-500/10 mb-4">
          <p className="text-sm text-yellow-400">
            ⚠️ You have {questions.length - answeredCount} unanswered question{questions.length - answeredCount !== 1 ? 's' : ''}
          </p>
        </Card>
      )}
    </div>
  )
}

export default QuizPage
