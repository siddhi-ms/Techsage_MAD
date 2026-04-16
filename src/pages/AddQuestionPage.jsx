/**
 * Add Question Page
 * Admin interface to create and add new quiz questions
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getSubjects } from '../services/subjectService'
import { getQuizzesBySubject } from '../services/quizService'
import { addQuestion } from '../services/questionService'
import Button from '../components/Button'
import Card from '../components/Card'
import InputField from '../components/InputField'

export const AddQuestionPage = () => {
  const navigate = useNavigate()
  const { user, userProfile } = useAuth()
  const [subjects, setSubjects] = useState([])
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    subjectId: '',
    quizId: '',
    questionText: '',
    options: ['', '', '', ''],
    correctOptionIndex: 0,
    difficulty: 'beginner',
    marks: 10,
    explanation: '',
  })

  useEffect(() => {
    if (!user || userProfile?.role !== 'admin') {
      navigate('/')
      return
    }

    loadSubjects()
  }, [user, userProfile, navigate])

  const loadSubjects = async () => {
    try {
      setLoading(true)
      const data = await getSubjects()
      setSubjects(data)
    } finally {
      setLoading(false)
    }
  }

  const handleSubjectChange = async (e) => {
    const subjectId = e.target.value
    setFormData(prev => ({ ...prev, subjectId, quizId: '' }))

    if (subjectId) {
      const data = await getQuizzesBySubject(subjectId)
      setQuizzes(data)
    } else {
      setQuizzes([])
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options]
    newOptions[index] = value
    setFormData(prev => ({ ...prev, options: newOptions }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.subjectId) newErrors.subjectId = 'Subject is required'
    if (!formData.quizId) newErrors.quizId = 'Quiz is required'
    if (!formData.questionText.trim()) newErrors.questionText = 'Question text is required'

    // Check all options are filled
    if (formData.options.some(opt => !opt.trim())) {
      newErrors.options = 'All options must be filled'
    }

    // Check if correct option is selected
    if (formData.correctOptionIndex === null) {
      newErrors.correctOptionIndex = 'Please select the correct answer'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setSubmitting(true)

    try {
      const result = await addQuestion({
        ...formData,
        createdBy: user.uid,
      })

      if (result.success) {
        alert('Question added successfully!')
        // Reset form
        setFormData({
          subjectId: '',
          quizId: '',
          questionText: '',
          options: ['', '', '', ''],
          correctOptionIndex: 0,
          difficulty: 'beginner',
          marks: 10,
          explanation: '',
        })
        setErrors({})
      } else {
        setErrors({ submit: result.error })
      }
    } catch (error) {
      setErrors({ submit: error.message })
    } finally {
      setSubmitting(false)
    }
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
      {/* Header */}
      <div className="mb-8">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate('/admin')}
          className="mb-4 w-auto"
        >
          ← Back
        </Button>
        <h1 className="text-3xl font-bold text-white mt-4">Add New Question</h1>
        <p className="text-gray-400 text-sm mt-2">Create a new quiz question</p>
      </div>

      {/* Form */}
      <Card className="p-6 space-y-6">
        {errors.submit && (
          <div className="p-4 bg-red-900/30 border border-red-500 rounded-lg text-red-400 text-sm">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Subject Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Subject <span className="text-red-400">*</span>
            </label>
            <select
              value={formData.subjectId}
              onChange={handleSubjectChange}
              className="input-field"
            >
              <option value="">Select a subject</option>
              {subjects.map(subject => (
                <option key={subject.subjectId} value={subject.subjectId}>
                  {subject.subjectName}
                </option>
              ))}
            </select>
            {errors.subjectId && <p className="text-red-400 text-sm mt-1">{errors.subjectId}</p>}
          </div>

          {/* Quiz Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Quiz <span className="text-red-400">*</span>
            </label>
            <select
              value={formData.quizId}
              onChange={handleInputChange}
              name="quizId"
              className="input-field"
              disabled={!formData.subjectId}
            >
              <option value="">Select a quiz</option>
              {quizzes.map(quiz => (
                <option key={quiz.quizId} value={quiz.quizId}>
                  {quiz.title}
                </option>
              ))}
            </select>
            {errors.quizId && <p className="text-red-400 text-sm mt-1">{errors.quizId}</p>}
          </div>

          {/* Question Text */}
          <InputField
            label="Question Text"
            type="text"
            name="questionText"
            placeholder="Enter your question"
            value={formData.questionText}
            onChange={handleInputChange}
            error={errors.questionText}
          />

          {/* Options */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-3">
              Options <span className="text-red-400">*</span>
            </label>
            <div className="space-y-2">
              {formData.options.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctOption"
                    checked={formData.correctOptionIndex === index}
                    onChange={() => setFormData(prev => ({ ...prev, correctOptionIndex: index }))}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <input
                    type="text"
                    placeholder={`Option ${index + 1}`}
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="input-field flex-1"
                  />
                </div>
              ))}
            </div>
            {errors.options && <p className="text-red-400 text-sm mt-2">{errors.options}</p>}
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Difficulty Level
            </label>
            <select
              value={formData.difficulty}
              onChange={handleInputChange}
              name="difficulty"
              className="input-field"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Marks */}
          <InputField
            label="Marks"
            type="number"
            name="marks"
            min="1"
            max="100"
            value={formData.marks}
            onChange={handleInputChange}
          />

          {/* Explanation */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Explanation (Optional)
            </label>
            <textarea
              name="explanation"
              placeholder="Explain why the correct answer is right"
              value={formData.explanation}
              onChange={handleInputChange}
              className="input-field min-h-24 resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            variant="primary"
            size="lg"
            type="submit"
            disabled={submitting}
          >
            {submitting ? 'Adding Question...' : 'Add Question'}
          </Button>
        </form>
      </Card>
    </div>
  )
}

export default AddQuestionPage
