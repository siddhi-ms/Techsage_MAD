/**
 * Role Selection Page
 * Choose between Student and Admin roles
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInUser, signUpUser } from '../services/authService'
import Button from '../components/Button'
import Card from '../components/Card'
import InputField from '../components/InputField'

export const RoleSelectionPage = () => {
  const navigate = useNavigate()
  const [showAuth, setShowAuth] = useState(false)
  const [isSignup, setIsSignup] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: '',
  })

  const handleRoleSelect = (role) => {
    setSelectedRole(role)
    setShowAuth(true)
    setIsSignup(true)
    setFormData({ email: '', password: '', name: '', confirmPassword: '' })
    setErrors({})
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (isSignup) {
      if (!formData.name.trim()) {
        newErrors.name = 'Name is required'
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)

    try {
      let result

      if (isSignup) {
        result = await signUpUser(formData.email, formData.name, formData.password)
      } else {
        result = await signInUser(formData.email, formData.password)
      }

      if (result.success) {
        // Navigate based on role
        if (selectedRole === 'admin') {
          navigate('/admin')
        } else {
          navigate('/student')
        }
      } else {
        setErrors({ auth: result.error })
      }
    } catch (error) {
      setErrors({ auth: error.message })
    } finally {
      setLoading(false)
    }
  }

  if (!showAuth) {
    return (
      <div className="mobile-container flex flex-col items-center justify-center px-6 space-y-6">
        <h1 className="text-4xl font-bold text-white mb-4">Welcome</h1>
        <p className="text-gray-400 text-center">Choose your role to get started</p>

        <div className="w-full space-y-4 mt-8">
          {/* Student Role */}
          <Card
            hoverable
            className="cursor-pointer p-8 border-2 border-transparent hover:border-purple-500"
            onClick={() => handleRoleSelect('student')}
          >
            <div className="text-center space-y-4">
              <div className="text-6xl">👨‍🎓</div>
              <h2 className="text-2xl font-bold text-white">Student</h2>
              <p className="text-gray-400 text-sm">Take quizzes and test your knowledge</p>
              <ul className="text-xs text-gray-400 space-y-2 text-left">
                <li>✓ Browse subjects</li>
                <li>✓ Take quizzes</li>
                <li>✓ Review answers</li>
                <li>✓ Track scores</li>
              </ul>
            </div>
          </Card>

          {/* Admin Role */}
          <Card
            hoverable
            className="cursor-pointer p-8 border-2 border-transparent hover:border-purple-500"
            onClick={() => handleRoleSelect('admin')}
          >
            <div className="text-center space-y-4">
              <div className="text-6xl">👨‍💼</div>
              <h2 className="text-2xl font-bold text-white">Admin</h2>
              <p className="text-gray-400 text-sm">Create quizzes and manage content</p>
              <ul className="text-xs text-gray-400 space-y-2 text-left">
                <li>✓ Create questions</li>
                <li>✓ Manage quizzes</li>
                <li>✓ View analytics</li>
                <li>✓ Manage users</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="mobile-container flex flex-col items-center justify-center px-6 py-8 overflow-y-auto">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => { setShowAuth(false); setSelectedRole(null) }}
            className="mb-4 w-auto px-4"
          >
            ← Back
          </Button>
          <h1 className="text-3xl font-bold text-white mt-4">
            {isSignup ? 'Create Account' : 'Sign In'}
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            {selectedRole === 'admin' ? 'Admin Access' : 'Student Mode'}
          </p>
        </div>

        {/* Auth Form */}
        <Card className="space-y-4">
          {errors.auth && (
            <div className="p-3 bg-red-900/30 border border-red-500 rounded-lg text-red-400 text-sm">
              {errors.auth}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <InputField
                label="Full Name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleInputChange}
                error={errors.name}
              />
            )}

            <InputField
              label="Email"
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleInputChange}
              error={errors.email}
            />

            <InputField
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
            />

            {isSignup && (
              <InputField
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                error={errors.confirmPassword}
              />
            )}

            <Button
              variant="primary"
              size="lg"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Processing...' : isSignup ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          {/* Toggle Auth Type */}
          <p className="text-center text-sm text-gray-400">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => setIsSignup(!isSignup)}
              className="text-purple-400 hover:text-purple-300 font-semibold"
            >
              {isSignup ? 'Sign In' : 'Create Account'}
            </button>
          </p>
        </Card>
      </div>
    </div>
  )
}

export default RoleSelectionPage
