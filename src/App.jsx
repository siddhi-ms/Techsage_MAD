import { AuthProvider } from './contexts/AuthContext'
import { QuizProvider } from './contexts/QuizContext'
import AppRoutes from './routes/AppRoutes'
import './styles/index.css'

/**
 * TECHSAGE - Main Application Component
 * Initializes auth context, quiz context, and routing
 */
function App() {
  return (
    <AuthProvider>
      <QuizProvider>
        <div className="bg-base min-h-screen">
          <AppRoutes />
        </div>
      </QuizProvider>
    </AuthProvider>
  )
}

export default App
