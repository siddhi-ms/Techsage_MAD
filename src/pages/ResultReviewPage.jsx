/**
 * Result Review Page
 * Display quiz results and detailed feedback
 */

import { useEffect, useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getQuestionsByIds } from '../services/questionService'
import { getResultById } from '../services/resultService'
import Button from '../components/Button'
import Card from '../components/Card'
import QuestionCard from '../components/QuestionCard'

export const ResultReviewPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { resultId } = useParams()

  const [result, setResult] = useState(location.state?.result || null)
  const [questions, setQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showAllAnswers, setShowAllAnswers] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/role')
      return
    }

    loadResult()
  }, [user, resultId, navigate])

  const loadResult = async () => {
    try {
      setLoading(true)
      setError(null)

      // If result not in state, fetch it
      let resultData = result
      if (!resultData) {
        console.log(`[ResultReviewPage] Fetching result: ${resultId}`)
        resultData = await getResultById(resultId)
        if (!resultData) {
          throw new Error('Result not found')
        }
        setResult(resultData)
      }

      // Get the question IDs that were attempted from the result
      // The result.answers array contains detailed question info
      let selectedQuestionIds = []
      if (resultData.answers && Array.isArray(resultData.answers)) {
        selectedQuestionIds = resultData.answers.map(a => a.questionId).filter(Boolean)
      }

      if (selectedQuestionIds.length === 0) {
        throw new Error('No question IDs found in result')
      }

      console.log(`[ResultReviewPage] Loading ${selectedQuestionIds.length} attempted questions by ID`)
      const questionsData = await getQuestionsByIds(selectedQuestionIds)

      if (!questionsData || questionsData.length === 0) {
        throw new Error(`Could not load questions for review`)
      }

      console.log(`[ResultReviewPage] Loaded ${questionsData.length} questions for review`)
      setQuestions(questionsData)
    } catch (err) {
      console.error('[ResultReviewPage] Error loading result:', err.message)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="mobile-container flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-purple-300 rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-400 mt-4">Loading results...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mobile-container flex items-center justify-center px-6">
        <Card className="text-center p-8 space-y-4">
          <div className="text-5xl">⚠️</div>
          <h2 className="text-2xl font-bold text-white">Error Loading Results</h2>
          <p className="text-red-400">{error}</p>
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

  if (!result || questions.length === 0) {
    return (
      <div className="mobile-container flex items-center justify-center px-6">
        <Card className="text-center p-8 space-y-4">
          <h2 className="text-2xl font-bold text-white">Results Not Available</h2>
          <p className="text-gray-400">Could not load your quiz results or questions</p>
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

  const passed = result.percentage >= 70
  const currentQuestion = questions[currentQuestionIndex]

  // Get the detailed answer info from result.answers array (NOT by question.id lookup)
  const getDetailedAnswer = () => {
    if (!result.answers || !Array.isArray(result.answers)) {
      return null
    }
    return result.answers[currentQuestionIndex]
  }

  return (
    <div className="mobile-container px-6 py-8 overflow-y-auto bg-gradient-to-b from-base to-dark-950">
      {/* Result Summary */}
      <Card className="mb-8 p-8 text-center border-2 border-purple-500/30">
        <div className={`text-6xl font-bold mb-4 ${passed ? 'text-green-400' : 'text-orange-400'}`}>
          {result.percentage}%
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">
          {passed ? '🎉 Great Job!' : '📚 Keep Practicing'}
        </h1>
        <p className={`text-lg font-semibold mb-6 ${passed ? 'text-green-400' : 'text-orange-400'}`}>
          {passed ? 'You Passed!' : 'Try Again'}
        </p>

        {/* Score Details */}
        <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-dark-700">
          <div>
            <div className="text-2xl font-bold text-purple-400">{result.correctAnswers}</div>
            <div className="text-xs text-gray-400 mt-1">Correct</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-400">{result.wrongAnswers}</div>
            <div className="text-xs text-gray-400 mt-1">Wrong</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-400">{result.totalQuestions}</div>
            <div className="text-xs text-gray-400 mt-1">Total</div>
          </div>
        </div>

        {/* Score and Time */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-400">Score:</span>
            <span className="font-bold text-white">{result.score}/{result.totalMarks}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Time Taken:</span>
            <span className="font-bold text-white">
              {Math.floor(result.timeTakenSeconds / 60)}m {result.timeTakenSeconds % 60}s
            </span>
          </div>
        </div>
      </Card>

      {/* Review Switch */}
      <div className="mb-6 flex gap-2">
        <Button
          variant={!showAllAnswers ? 'primary' : 'secondary'}
          onClick={() => setShowAllAnswers(false)}
          className="flex-1"
        >
          Summary
        </Button>
        <Button
          variant={showAllAnswers ? 'primary' : 'secondary'}
          onClick={() => setShowAllAnswers(true)}
          className="flex-1"
        >
          Review Answers
        </Button>
      </div>

      {/* Summary View */}
      {!showAllAnswers ? (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Performance Summary</h2>

          <Card>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-gray-400 mb-2">Answer Breakdown</div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-sm">Correct Answers</span>
                    <span className="text-green-400 font-bold">{result.correctAnswers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Wrong Answers</span>
                    <span className="text-red-400 font-bold">{result.wrongAnswers}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-dark-700">
                <div className="text-sm text-gray-400 mb-2">Score Calculation</div>
                <div className="flex justify-between font-mono text-sm">
                  <span>Points Earned:</span>
                  <span className="text-purple-400">{result.score}</span>
                </div>
                <div className="flex justify-between font-mono text-sm">
                  <span>Total Points:</span>
                  <span className="text-purple-400">{result.totalMarks}</span>
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-2">
            <Button
              variant="primary"
              onClick={() => setShowAllAnswers(true)}
              className="w-full"
            >
              Review Each Answer
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/student')}
              className="w-full"
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Detailed Review</h2>

          {/* Current Question Review */}
          {currentQuestion && (
            <div className="space-y-4">
              {/* Question */}
              <Card className="p-6">
                <div className="mb-4">
                  <div className="text-xs text-gray-400 font-semibold mb-2">QUESTION {currentQuestionIndex + 1} OF {questions.length}</div>
                  <h3 className="text-lg font-bold text-white">{currentQuestion.questionText}</h3>
                </div>

                {/* Options */}
                <div className="space-y-2">
                  {currentQuestion.options && currentQuestion.options.map((option, index) => {
                    const detailedAnswer = getDetailedAnswer()
                    const isCorrectAnswer = index === currentQuestion.correctOptionIndex
                    const isSelectedAnswer = index === detailedAnswer?.selectedIndex
                    const isCorrect = detailedAnswer?.isCorrect

                    let optionClassName =
                      'p-4 rounded-lg border-2 transition-all cursor-default '

                    if (isCorrectAnswer && !isSelectedAnswer) {
                      // Show correct answer if not selected
                      optionClassName +=
                        'border-green-500 bg-green-500/10 '
                    } else if (isSelectedAnswer && isCorrect) {
                      // Correct selection
                      optionClassName +=
                        'border-green-500 bg-green-500/20 '
                    } else if (isSelectedAnswer && !isCorrect) {
                      // Wrong selection
                      optionClassName +=
                        'border-red-500 bg-red-500/20 '
                    } else {
                      // Unselected, incorrect answer
                      optionClassName +=
                        'border-dark-600 bg-dark-800 text-gray-400'
                    }

                    return (
                      <div key={index} className={optionClassName}>
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              isCorrectAnswer && !isSelectedAnswer
                                ? 'border-green-500 bg-green-500/20'
                                : isSelectedAnswer && isCorrect
                                ? 'border-green-500 bg-green-500'
                                : isSelectedAnswer && !isCorrect
                                ? 'border-red-500 bg-red-500'
                                : 'border-dark-500'
                            }`}
                          >
                            {isSelectedAnswer && isCorrect && (
                              <span className="text-white text-sm">✓</span>
                            )}
                            {isSelectedAnswer && !isCorrect && (
                              <span className="text-white text-sm">✗</span>
                            )}
                            {isCorrectAnswer && !isSelectedAnswer && (
                              <span className="text-green-500 text-sm">✓</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">{option}</p>
                            {isCorrectAnswer && !isSelectedAnswer && (
                              <p className="text-xs text-green-400 mt-1">Correct answer</p>
                            )}
                            {isSelectedAnswer && isCorrect && (
                              <p className="text-xs text-green-400 mt-1">Your correct answer</p>
                            )}
                            {isSelectedAnswer && !isCorrect && (
                              <p className="text-xs text-red-400 mt-1">Your answer (incorrect)</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>

              {/* Answer Details */}
              {(() => {
                const detailedAnswer = getDetailedAnswer()
                if (!detailedAnswer) return null

                return (
                  <Card className={`p-6 border-l-4 ${
                    detailedAnswer.isCorrect
                      ? 'border-l-green-500 bg-green-500/5'
                      : 'border-l-red-500 bg-red-500/5'
                  }`}>
                    <div className="space-y-4">
                      {/* Result Badge */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-400">Result</span>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-bold ${
                            detailedAnswer.isCorrect
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {detailedAnswer.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                        </span>
                      </div>

                      {/* Marks */}
                      <div className="flex items-center justify-between pt-2 border-t border-dark-700">
                        <span className="text-sm font-semibold text-gray-400">Marks</span>
                        <span className="text-lg font-bold text-purple-400">
                          {detailedAnswer.marksAwarded}/{currentQuestion.marks || 1}
                        </span>
                      </div>

                      {/* Explanation */}
                      {detailedAnswer.explanation && (
                        <div className="pt-2 border-t border-dark-700">
                          <div className="text-sm font-semibold text-gray-400 mb-2">Explanation</div>
                          <p className="text-sm text-gray-300 leading-relaxed">
                            {detailedAnswer.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })()}
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-6 mb-6">
            <Button
              variant="secondary"
              onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
              className="flex-1"
            >
              ← Previous
            </Button>

            <Button
              variant="secondary"
              onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))}
              disabled={currentQuestionIndex === questions.length - 1}
              className="flex-1"
            >
              Next →
            </Button>
          </div>

          {/* Question Navigator */}
          <div className="bg-dark-800 rounded-2xl p-4 mb-6">
            <p className="text-xs text-gray-400 mb-3 font-semibold">NAVIGATE QUESTIONS</p>
            <div className="grid grid-cols-5 gap-2">
              {result.answers && result.answers.map((answer, idx) => {
                const isCorrect = answer?.isCorrect
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                      idx === currentQuestionIndex
                        ? 'bg-purple-500 text-white'
                        : isCorrect
                        ? 'bg-green-500/30 text-green-400 border border-green-500'
                        : 'bg-red-500/30 text-red-400 border border-red-500'
                    }`}
                  >
                    {isCorrect ? '✓' : '✗'}
                  </button>
                )
              })}
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={() => navigate('/student')}
            className="w-full"
          >
            Back to Dashboard
          </Button>
        </div>
      )}
    </div>
  )
}

export default ResultReviewPage
