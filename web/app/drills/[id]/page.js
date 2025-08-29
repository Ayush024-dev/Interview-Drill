'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import ProtectedRoute from '../../components/ProtectedRoute'

export default function DrillPage() {
  const params = useParams()
  const router = useRouter()
  const [drill, setDrill] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [timeLeft, setTimeLeft] = useState(null)

  useEffect(() => {
    if (params.id) {
      fetchDrill()
    }
  }, [params.id])

  useEffect(() => {
    if (drill && timeLeft !== null) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            handleSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [drill, timeLeft])

  const fetchDrill = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/drills/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setDrill(data)
        // Set initial answers object
        const initialAnswers = {}
        data.questions.forEach(q => {
          initialAnswers[q.id] = ''
        })
        setAnswers(initialAnswers)
        // Set timer (30 minutes per question)
        setTimeLeft(data.questions.length * 30 * 60)
      } else {
        console.error('Failed to fetch drill')
      }
    } catch (error) {
      console.error('Error fetching drill:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const handleSubmit = async () => {
    if (submitting) return
    
    setSubmitting(true)
    try {
      const response = await fetch('http://localhost:8080/api/attempts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          drillId: params.id,
          answers: Object.entries(answers).map(([qid, text]) => ({ qid, text }))
        }),
        credentials: 'include'
      })

      if (response.ok) {
        const result = await response.json()
        alert(`Drill completed! Your score: ${result.score}`)
        router.push('/dashboard')
      } else {
        const error = await response.json()
        if (error.error?.code === 'AUTH_REQUIRED') {
          alert('Please sign in to submit your answers')
          router.push('/api/auth/google')
        } else {
          alert('Failed to submit answers')
        }
      }
    } catch (error) {
      console.error('Error submitting answers:', error)
      alert('Failed to submit answers')
    } finally {
      setSubmitting(false)
    }
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-lg">Loading drill...</div>
      </div>
    )
  }

  if (!drill) {
    return (
      <div className="text-center py-12">
        <div className="text-lg text-red-600">Drill not found</div>
        <button 
          onClick={() => router.push('/drills')}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Drills
        </button>
      </div>
    )
  }

  const currentQuestion = drill.questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === drill.questions.length - 1

  return (
    <ProtectedRoute>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{drill.title}</h1>
            <div className="flex items-center gap-4 mt-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                drill.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                drill.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {drill.difficulty}
              </span>
              <span className="text-gray-600">{drill.questions.length} questions</span>
            </div>
          </div>
          {timeLeft !== null && (
            <div className="text-right">
              <div className="text-2xl font-bold text-red-600">
                {formatTime(timeLeft)}
              </div>
              <div className="text-sm text-gray-500">Time remaining</div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {drill.tags.map((tag, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">
            Question {currentQuestionIndex + 1} of {drill.questions.length}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(((currentQuestionIndex + 1) / drill.questions.length) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / drill.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Current Question */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Question {currentQuestionIndex + 1}
        </h2>
        <p className="text-gray-700 mb-6 text-lg leading-relaxed">
          {currentQuestion.prompt}
        </p>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Answer:
          </label>
          <textarea
            value={answers[currentQuestion.id] || ''}
            onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
            placeholder="Write your answer here..."
            className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Keywords Hint */}
        {currentQuestion.keywords && currentQuestion.keywords.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-blue-800 mb-2">Keywords to consider:</h4>
            <div className="flex flex-wrap gap-2">
              {currentQuestion.keywords.map((keyword, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
            disabled={currentQuestionIndex === 0}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Drill'}
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Next Question
            </button>
          )}
        </div>
      </div>

      {/* Question Navigation */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Question Navigation</h3>
        <div className="grid grid-cols-5 gap-2">
          {drill.questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`p-3 rounded-md text-sm font-medium transition-colors ${
                index === currentQuestionIndex
                  ? 'bg-blue-600 text-white'
                  : answers[drill.questions[index].id]
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
    </ProtectedRoute>
  )
}
