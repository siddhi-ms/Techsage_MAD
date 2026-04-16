/**
 * Quiz Context Provider
 * Manages quiz state, current question, answers, and timer
 */

import React, { createContext, useContext, useState, useCallback } from 'react'

const QuizContext = createContext(null)

export const QuizProvider = ({ children }) => {
  const [currentQuiz, setCurrentQuiz] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({}) // { questionId: selectedIndex }
  const [timeRemaining, setTimeRemaining] = useState(null)
  const [attemptId, setAttemptId] = useState(null)
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  // Initialize quiz
  const startQuiz = useCallback((quiz, quizQuestions) => {
    setCurrentQuiz(quiz)
    setQuestions(quizQuestions)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setTimeRemaining(quiz.timeLimitSeconds)
    setQuizStarted(true)
    setQuizSubmitted(false)
  }, [])

  // Select answer for current question
  const selectAnswer = useCallback((questionId, optionIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex,
    }))
  }, [])

  // Move to next question
  const nextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }, [currentQuestionIndex, questions.length])

  // Move to previous question
  const prevQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }, [currentQuestionIndex])

  // Jump to specific question
  const jumpToQuestion = useCallback((index) => {
    if (index >= 0 && index < questions.length) {
      setCurrentQuestionIndex(index)
    }
  }, [questions.length])

  // Reset quiz
  const resetQuiz = useCallback(() => {
    setCurrentQuiz(null)
    setCurrentQuestionIndex(0)
    setQuestions([])
    setAnswers({})
    setTimeRemaining(null)
    setAttemptId(null)
    setQuizStarted(false)
    setQuizSubmitted(false)
  }, [])

  // Submit quiz
  const submitQuiz = useCallback(() => {
    setQuizSubmitted(true)
  }, [])

  const value = {
    currentQuiz,
    currentQuestionIndex,
    questions,
    currentQuestion: questions[currentQuestionIndex] || null,
    answers,
    timeRemaining,
    attemptId,
    quizStarted,
    quizSubmitted,
    startQuiz,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    jumpToQuestion,
    resetQuiz,
    submitQuiz,
    setTimeRemaining,
    setAttemptId,
  }

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
}

export const useQuiz = () => {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider')
  }
  return context
}
