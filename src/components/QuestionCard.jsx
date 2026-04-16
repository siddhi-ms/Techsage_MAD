/**
 * Question Card Component
 * Displays a single question with options
 * 
 * Expected question fields:
 * - questionText: The question wording
 * - options: Array of answer options
 * - correctOptionIndex: Index of the correct answer
 * - explanation: Explanation for the correct answer
 * - marks: Points for this question
 * - difficulty: easy | medium | hard
 */

import Card from './Card'

export const QuestionCard = ({ 
  question, 
  selectedAnswer, 
  onSelectAnswer,
  showResult = false,
}) => {
  if (!question) return null

  return (
    <Card className="mb-6">
      <div className="space-y-4">
        {/* Question Number and Difficulty */}
        <div className="flex justify-between items-start">
          <span className="text-sm text-purple-400 font-semibold">
            Question {question.order || 1}
          </span>
          <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
            question.difficulty === 'easy' || question.difficulty === 'beginner' ? 'bg-green-900/30 text-green-400' :
            question.difficulty === 'medium' || question.difficulty === 'intermediate' ? 'bg-yellow-900/30 text-yellow-400' :
            'bg-red-900/30 text-red-400'
          }`}>
            {question.difficulty}
          </span>
        </div>

        {/* Question Text */}
        <h3 className="text-lg font-bold text-white leading-relaxed">
          {question.questionText}
        </h3>

        {/* Marks */}
        <div className="text-sm text-gray-400">
          Marks: <span className="text-purple-400 font-semibold">{question.marks || 10}</span>
        </div>

        {/* Options */}
        <div className="space-y-3 mt-6">
          {question.options && question.options.map((option, index) => (
            <label
              key={index}
              className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                selectedAnswer === index
                  ? 'border-purple-500 bg-purple-500/20'
                  : 'border-dark-700 hover:border-purple-500/50'
              } ${showResult ? (
                index === question.correctOptionIndex 
                  ? 'border-green-500 bg-green-500/20'
                  : selectedAnswer === index && index !== question.correctOptionIndex
                  ? 'border-red-500 bg-red-500/20'
                  : ''
              ) : ''}`}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={index}
                checked={selectedAnswer === index}
                onChange={() => !showResult && onSelectAnswer(index)}
                disabled={showResult}
                className="w-4 h-4 cursor-pointer"
              />
              <span className="ml-4 text-white flex-1">{option}</span>
              {showResult && index === question.correctOptionIndex && (
                <span className="ml-2 text-green-400 text-sm font-semibold">✓</span>
              )}
              {showResult && selectedAnswer === index && index !== question.correctOptionIndex && (
                <span className="ml-2 text-red-400 text-sm font-semibold">✗</span>
              )}
            </label>
          ))}
        </div>

        {/* Explanation (only in review) */}
        {showResult && question.explanation && (
          <div className="mt-6 p-4 bg-dark-900/80 rounded-lg border border-purple-500/30">
            <p className="text-sm text-gray-300">
              <span className="text-purple-400 font-semibold">Explanation:</span> {question.explanation}
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}

export default QuestionCard
