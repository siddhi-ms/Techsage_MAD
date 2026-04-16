/**
 * Splash Page
 * Initial landing page for TECHSAGE
 */

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookIcon, TargetIcon, TrophyIcon } from '../components/Icons'
import Button from '../components/Button'

export const SplashPage = () => {
  const navigate = useNavigate()

  useEffect(() => {
    // Auto-redirect after 4 seconds
    const timer = setTimeout(() => {
      navigate('/role')
    }, 4000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="mobile-container min-h-screen flex bg-dark-950">
      {/* Left Sidebar - Logo Section */}
      <div className="hidden md:flex md:w-1/3 flex-col items-center justify-center px-8 bg-gradient-to-b from-purple-950/20 to-dark-950 border-r border-purple-500/20">
        <div className="text-center space-y-6">
          {/* TECHSAGE Icon */}
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mb-6">
            <div className="text-5xl">✦</div>
          </div>
          
          <h1 className="text-4xl font-bold text-white">TECHSAGE</h1>
          <p className="text-gray-400 text-sm">Think, Solve, Conquer!</p>
          
          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-3 text-gray-300">
              <BookIcon className="w-5 h-5 text-purple-400" />
              <span className="text-sm">Learn Concepts</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <TargetIcon className="w-5 h-5 text-purple-400" />
              <span className="text-sm">Practice Skills</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <TrophyIcon className="w-5 h-5 text-purple-400" />
              <span className="text-sm">Achieve Results</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-12 py-8 space-y-8">
        {/* Mobile Logo (Visible on small screens) */}
        <div className="md:hidden text-center mb-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4">
            <div className="text-3xl">✦</div>
          </div>
          <h1 className="text-3xl font-bold text-white">TECHSAGE</h1>
        </div>

        {/* Main Heading */}
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Select your path
          </h2>
          <p className="text-gray-400 text-lg max-w-lg">
            Choose how you want to interact with the platform
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-3 gap-4 md:gap-6 my-8 md:my-12">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 mx-auto bg-purple-500/20 rounded-xl flex items-center justify-center">
              <BookIcon className="w-6 h-6 text-purple-400" />
            </div>
            <p className="text-sm text-gray-300">Learn</p>
          </div>
          <div className="text-center space-y-3">
            <div className="w-12 h-12 mx-auto bg-purple-500/20 rounded-xl flex items-center justify-center">
              <TargetIcon className="w-6 h-6 text-purple-400" />
            </div>
            <p className="text-sm text-gray-300">Practice</p>
          </div>
          <div className="text-center space-y-3">
            <div className="w-12 h-12 mx-auto bg-purple-500/20 rounded-xl flex items-center justify-center">
              <TrophyIcon className="w-6 h-6 text-purple-400" />
            </div>
            <p className="text-sm text-gray-300">Achieve</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="w-full max-w-sm space-y-4 mt-12">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/role')}
            className="w-full"
          >
            Get Started →
          </Button>
          <p className="text-xs text-gray-500 text-center">
            Redirecting in 4 seconds...
          </p>
        </div>
      </div>
    </div>
  )
}

export default SplashPage


