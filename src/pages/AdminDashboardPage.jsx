/**
 * Admin Dashboard Page
 * Main hub for admins to manage quizzes and questions
 */

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getSubjects } from '../services/subjectService'
import { getAllQuizzes } from '../services/quizService'
import { signOutUser } from '../services/authService'
import { PlusIcon, ListIcon, BarChartIcon, LogoutIcon, CogIcon } from '../components/Icons'
import Button from '../components/Button'
import Card from '../components/Card'

export const AdminDashboardPage = () => {
  const navigate = useNavigate()
  const { userProfile, user } = useAuth()
  const [subjects, setSubjects] = useState([])
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalSubjects: 0,
    totalQuizzes: 0,
    totalQuestions: 0,
  })

  useEffect(() => {
    if (!user || userProfile?.role !== 'admin') {
      navigate('/')
      return
    }

    loadAdminData()
  }, [user, userProfile, navigate])

  const loadAdminData = async () => {
    try {
      setLoading(true)
      const subjectsData = await getSubjects()
      const quizzesData = await getAllQuizzes()

      setSubjects(subjectsData)
      setQuizzes(quizzesData)

      setStats({
        totalSubjects: subjectsData.length,
        totalQuizzes: quizzesData.length,
        totalQuestions: 0, // Will be fetched with real backend
      })
    } finally {
      setLoading(false)
    }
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
            Admin Panel
          </h1>
          <p className="text-gray-400 text-sm">Manage quiz platform content</p>
        </div>
        <button
          onClick={handleLogout}
          className="p-3 hover:bg-dark-800 rounded-xl transition-colors"
          title="Logout"
        >
          <LogoutIcon className="w-6 h-6 text-gray-400 hover:text-white" />
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-purple-400">{stats.totalSubjects}</div>
          <div className="text-xs text-gray-400 mt-1">Subjects</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-purple-400">{stats.totalQuizzes}</div>
          <div className="text-xs text-gray-400 mt-1">Quizzes</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-purple-400">{stats.totalQuestions}</div>
          <div className="text-xs text-gray-400 mt-1">Questions</div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={() => navigate('/admin/add-question')}
            className="flex items-center gap-3 p-4 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 rounded-xl transition-all text-left"
          >
            <PlusIcon className="w-5 h-5 text-purple-400 flex-shrink-0" />
            <div>
              <div className="font-semibold text-white">Add New Question</div>
              <div className="text-xs text-gray-400">Create a new quiz question</div>
            </div>
          </button>
          
          <button
            disabled
            className="flex items-center gap-3 p-4 bg-dark-800/50 opacity-50 rounded-xl"
            title="Coming soon"
          >
            <ListIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <div>
              <div className="font-semibold text-gray-400">View All Questions</div>
              <div className="text-xs text-gray-500">Coming soon</div>
            </div>
          </button>
          
          <button
            disabled
            className="flex items-center gap-3 p-4 bg-dark-800/50 opacity-50 rounded-xl"
            title="Coming soon"
          >
            <BarChartIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <div>
              <div className="font-semibold text-gray-400">View Statistics</div>
              <div className="text-xs text-gray-500">Coming soon</div>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Quizzes */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Recent Quizzes</h2>
        {quizzes.length > 0 ? (
          <div className="space-y-3">
            {quizzes.slice(0, 5).map(quiz => (
              <Card key={quiz.quizId} className="p-4 border-2 border-transparent hover:border-purple-500 transition-all cursor-pointer">
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate">{quiz.title}</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {quiz.totalQuestions} questions • {Math.floor(quiz.timeLimitSeconds / 60)} min
                    </p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap flex-shrink-0 ${
                    quiz.difficulty === 'beginner' ? 'bg-green-900/30 text-green-400' :
                    quiz.difficulty === 'intermediate' ? 'bg-yellow-900/30 text-yellow-400' :
                    'bg-red-900/30 text-red-400'
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center p-8">
            <div className="w-12 h-12 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <CogIcon className="w-6 h-6 text-gray-500" />
            </div>
            <p className="text-gray-400">No quizzes created yet</p>
            <p className="text-xs text-gray-500 mt-2">Click "Add New Question" to get started</p>
          </Card>
        )}
      </div>
    </div>
  )
}

export default AdminDashboardPage
