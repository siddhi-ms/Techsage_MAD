import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from '../components/PrivateRoute'

// Import pages
import SplashPage from '../pages/SplashPage'
import RoleSelectionPage from '../pages/RoleSelectionPage'
import StudentDashboardPage from '../pages/StudentDashboardPage'
import QuizPage from '../pages/QuizPage'
import ResultReviewPage from '../pages/ResultReviewPage'
import AdminDashboardPage from '../pages/AdminDashboardPage'
import AddQuestionPage from '../pages/AddQuestionPage'

/**
 * App Router Configuration
 * Defines all routes for the TECHSAGE application
 */
export const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<SplashPage />} />
        <Route path="/role" element={<RoleSelectionPage />} />

        {/* Student Routes (Protected) */}
        <Route
          path="/student"
          element={
            <PrivateRoute requiredRole="student">
              <StudentDashboardPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/quiz/:quizId"
          element={
            <PrivateRoute requiredRole="student">
              <QuizPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/result/:resultId"
          element={
            <PrivateRoute requiredRole="student">
              <ResultReviewPage />
            </PrivateRoute>
          }
        />

        {/* Admin Routes (Protected) */}
        <Route
          path="/admin"
          element={
            <PrivateRoute requiredRole="admin">
              <AdminDashboardPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/add-question"
          element={
            <PrivateRoute requiredRole="admin">
              <AddQuestionPage />
            </PrivateRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default AppRoutes
