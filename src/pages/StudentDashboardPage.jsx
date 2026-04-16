/**
 * Student Dashboard Page
 * Main hub for students to browse and take quizzes
 */

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getSubjects } from '../services/subjectService'
import { getQuizzesBySubject } from '../services/quizService'
import { signOutUser } from '../services/authService'
import { BookIcon, StarIcon, BoltIcon, LogoutIcon } from '../components/Icons'
import Button from '../components/Button'
import Card from '../components/Card'

export const StudentDashboardPage = () => {
  const navigate = useNavigate()
  const { userProfile, user } = useAuth()
  const [subjects, setSubjects] = useState([])
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/role')
      return
    }

    loadSubjects()
  }, [user, navigate])

  const loadSubjects = async () => {
    try {
      setLoading(true)
      const data = await getSubjects()
      
      if (!data || data.length === 0) {
        console.warn('[StudentDashboard] No subjects found. Check Firestore isActive/isDeleted filters.')
      }
      
      setSubjects(data)
    } catch (error) {
      console.error('[StudentDashboard] Error loading subjects:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectSubject = async (subject) => {
    setSelectedSubject(subject)
    try {
      console.log(`[StudentDashboard] Loading quizzes for subject: ${subject.subjectId}`)
      const data = await getQuizzesBySubject(subject.subjectId)
      
      if (!data || data.length === 0) {
        console.warn(`[StudentDashboard] No quizzes found for subject: ${subject.subjectId}`)
      }
      
      setQuizzes(data)
    } catch (error) {
      console.error('[StudentDashboard] Error loading quizzes:', error)
    }
  }

  const handleStartQuiz = (quiz) => {
    navigate(`/quiz/${quiz.quizId}`, { state: { quiz } })
  }

  const handleLogout = async () => {
    await signOutUser()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="mobile-container flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-purple-300 rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-400 mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mobile-container px-6 py-8 overflow-y-auto bg-gradient-to-b from-base to-dark-950">
      {/* Header Section */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back
          </h1>
          <p className="text-purple-400 font-semibold">Hi, {userProfile?.name || 'Student'}! 👋</p>
        </div>
        <button
          onClick={handleLogout}
          className="p-3 hover:bg-dark-800 rounded-xl transition-colors"
          title="Logout"
        >
          <LogoutIcon className="w-6 h-6 text-gray-400 hover:text-white" />
        </button>
      </div>

      {!selectedSubject ? (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">#42</div>
              <div className="text-xs text-gray-400 mt-1">Rank</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">1,250</div>
              <div className="text-xs text-gray-400 mt-1">Points</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">92%</div>
              <div className="text-xs text-gray-400 mt-1">Accuracy</div>
            </Card>
          </div>

          {/* Quick Quiz Button */}
          <Button
            variant="primary"
            size="lg"
            onClick={() => subjects.length > 0 && handleSelectSubject(subjects[0])}
            className="w-full mb-8 flex items-center justify-center gap-2"
          >
            <BoltIcon className="w-5 h-5" />
            Start Quick Quiz
          </Button>

          {/* Subjects Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">My Subjects</h2>
              {subjects.length > 0 && (
                <span className="text-xs text-gray-400">View all</span>
              )}
            </div>

            {subjects.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {subjects.map(subject => (
                  <Card
                    key={subject.subjectId}
                    hoverable
                    className="cursor-pointer p-6 flex flex-col gap-4 border-2 border-transparent hover:border-purple-500 transition-all"
                    onClick={() => handleSelectSubject(subject)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-sm line-clamp-2">{subject.subjectName}</h3>
                        <p className="text-xs text-gray-400 mt-1">{subject.description}</p>
                      </div>
                      <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0 ml-2">
                        <BookIcon className="w-5 h-5 text-purple-400" />
                      </div>
                    </div>
                    
                    <div className="pt-3 border-t border-dark-700">
                      <div className="text-xs text-purple-400 font-mono">{subject.subjectCode}</div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="text-center p-8">
                <p className="text-gray-400">No subjects available. Check your Firestore database or filters.</p>
              </Card>
            )}
          </div>
        </>
      ) : (
        <div>
          {/* Back Button */}
          <button
            onClick={() => setSelectedSubject(null)}
            className="mb-6 flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            ← Back to Subjects
          </button>

          {/* Subject Header */}
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white">{selectedSubject.subjectName}</h2>
            <p className="text-gray-400 text-sm mt-2">{selectedSubject.description}</p>
          </div>

          {/* Quizzes List */}
          {quizzes.length > 0 ? (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Available Quizzes</h3>
              {quizzes.map(quiz => (
                <Card key={quiz.quizId} hoverable className="p-6 border-2 border-transparent hover:border-purple-500 transition-all">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-white">{quiz.title}</h4>
                        <p className="text-sm text-gray-400 mt-1">{quiz.description}</p>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap ml-2 ${
                        quiz.difficulty === 'beginner' ? 'bg-green-900/30 text-green-400' :
                        quiz.difficulty === 'intermediate' ? 'bg-yellow-900/30 text-yellow-400' :
                        'bg-red-900/30 text-red-400'
                      }`}>
                        {quiz.difficulty}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-4 py-4 border-t border-dark-700">
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-400">{quiz.totalQuestions}</div>
                        <div className="text-xs text-gray-400">Questions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-400">{Math.floor(quiz.timeLimitSeconds / 60)}</div>
                        <div className="text-xs text-gray-400">Minutes</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-purple-400">{quiz.totalMarks}</div>
                        <div className="text-xs text-gray-400">Marks</div>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      onClick={() => handleStartQuiz(quiz)}
                      className="mt-4 w-full"
                    >
                      Start Quiz
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center p-8">
              <p className="text-gray-400">No quizzes available for this subject</p>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}

export default StudentDashboardPage
