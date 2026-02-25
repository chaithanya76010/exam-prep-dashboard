import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api'

export default function MockTest({ user }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const topicId = searchParams.get('topic')
  
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [testData, setTestData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTestData()
  }, [id])

  const fetchTestData = async () => {
    try {
      const data = await api.getMockTest(id)
      setTestData(data)
      setTimeLeft(data.duration)
    } catch (error) {
      console.error('Error fetching test:', error)
      navigate('/dashboard')
    }
    setLoading(false)
  }

  let questions = testData?.questions || []
  
  // Filter questions by topic if topic parameter is provided (for future use)
  if (topicId && testData) {
    // For now, no topic filtering since questions don't have subject field consistently
    // questions = questions.filter(q => q.subject === topicId)
  }

  const testName = testData?.name || 'Mock Test'

  useEffect(() => {
    if (timeLeft <= 0 || !testData) return

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [timeLeft, testData])

  const handleSubmit = async () => {
    const score = Object.keys(answers).filter(q => answers[q] === questions[q-1]?.correct).length
    const result = {
      mockTestId: id,
      score,
      total: questions.length,
      answers,
      timeTaken: testData.duration - timeLeft
    }
    
    try {
      await api.submitResult(result)
      localStorage.setItem(`result-${id}`, JSON.stringify({
        ...result,
        questions,
        testName,
        topicId
      }))
      navigate(`/result/${id}`)
    } catch (error) {
      console.error('Error submitting result:', error)
      // Still navigate even if API fails
      localStorage.setItem(`result-${id}`, JSON.stringify({
        ...result,
        questions,
        testName,
        topicId
      }))
      navigate(`/result/${id}`)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const answeredCount = Object.keys(answers).length
  const progress = ((currentQ + 1) / questions.length) * 100

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Loading test...</h2>
        </div>
      </div>
    )
  }

  if (!testData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Test not found</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => {
                if (topicId) {
                  navigate(`/syllabus/${id}`)
                } else {
                  navigate('/dashboard')
                }
              }}
              className="flex items-center text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">{testName}</h2>
                <p className="text-sm text-gray-600">{answeredCount}/{questions.length} answered</p>
              </div>
            </div>
            
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-bold text-lg ${
              timeLeft < 300 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-blue-100 text-blue-600'
            }`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatTime(timeLeft)}
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQ + 1} of {questions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                style={{width: `${progress}%`}}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
                    Question {currentQ + 1}
                  </span>
                  {questions[currentQ]?.subject && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                      {questions[currentQ].subject}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
                {questions[currentQ].text}
              </h3>

              <div className="space-y-3">
                {questions[currentQ].options.map((option, idx) => {
                  const isSelected = answers[currentQ + 1] === idx
                  return (
                    <label 
                      key={idx} 
                      className={`flex items-center p-4 sm:p-5 border-2 rounded-xl cursor-pointer transition-all transform hover:scale-[1.02] ${
                        isSelected 
                          ? 'border-indigo-600 bg-indigo-50 shadow-lg' 
                          : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q${currentQ}`}
                        checked={isSelected}
                        onChange={() => setAnswers({...answers, [currentQ + 1]: idx})}
                        className="w-5 h-5 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className={`ml-4 text-base sm:text-lg ${isSelected ? 'font-semibold text-indigo-900' : 'text-gray-700'}`}>
                        {option}
                      </span>
                    </label>
                  )
                })}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 gap-4">
                <button
                  onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
                  disabled={currentQ === 0}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all transform hover:scale-105 active:scale-95"
                >
                  ← Previous
                </button>
                
                {currentQ < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQ(currentQ + 1)}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 font-semibold shadow-lg transition-all transform hover:scale-105 active:scale-95"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    onClick={() => setShowSubmitModal(true)}
                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-semibold shadow-lg transition-all transform hover:scale-105 active:scale-95"
                  >
                    Submit Test ✓
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Palette Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Question Palette
              </h3>
              
              <div className="grid grid-cols-5 gap-2 mb-4">
                {questions.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentQ(idx)}
                    className={`w-full aspect-square rounded-lg font-bold text-sm transition-all transform hover:scale-110 ${
                      answers[idx + 1] !== undefined 
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    } ${currentQ === idx ? 'ring-4 ring-indigo-600 ring-offset-2' : ''}`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded mr-2"></div>
                    <span className="text-gray-700">Answered</span>
                  </div>
                  <span className="font-bold text-green-700">{answeredCount}</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-gray-300 rounded mr-2"></div>
                    <span className="text-gray-700">Not Answered</span>
                  </div>
                  <span className="font-bold text-gray-700">{questions.length - answeredCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full transform transition-all">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Submit Test?</h3>
              <p className="text-gray-600">
                You have answered {answeredCount} out of {questions.length} questions.
                {answeredCount < questions.length && ' Some questions are unanswered.'}
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-semibold shadow-lg transition-all"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
