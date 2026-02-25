import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'

export default function TestResult({ user, onLogout }) {
  const { id } = useParams()
  const [result, setResult] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem(`result-${id}`)
    if (saved) setResult(JSON.parse(saved))
  }, [id])

  if (!result) return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading results...</p>
      </div>
    </div>
  )

  const percentage = ((result.score / result.total) * 100).toFixed(1)
  const timeTaken = Math.floor(result.timeTaken / 60)
  const timeSeconds = result.timeTaken % 60

  // Calculate subject-wise performance
  const subjectStats = {}
  result.questions.forEach((q, idx) => {
    if (q.subject) {
      if (!subjectStats[q.subject]) {
        subjectStats[q.subject] = { correct: 0, total: 0 }
      }
      subjectStats[q.subject].total++
      if (result.answers[idx + 1] === q.correct) {
        subjectStats[q.subject].correct++
      }
    }
  })

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.9
    utterance.pitch = 1
    speechSynthesis.speak(utterance)
  }

  const getPerformanceColor = (percentage) => {
    if (percentage >= 80) return 'from-green-500 to-emerald-500'
    if (percentage >= 60) return 'from-blue-500 to-cyan-500'
    if (percentage >= 40) return 'from-yellow-500 to-orange-500'
    return 'from-red-500 to-pink-500'
  }

  const getPerformanceEmoji = (percentage) => {
    if (percentage >= 80) return '🌟'
    if (percentage >= 60) return '👍'
    if (percentage >= 40) return '📊'
    return '💪'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Result Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 relative overflow-hidden">
          <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${getPerformanceColor(percentage)}`}></div>
          
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{getPerformanceEmoji(percentage)}</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Test Completed!</h1>
            <p className="text-gray-600">{result.testName || `Mock Test ${id}`}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
              <p className="text-gray-600 text-sm mb-2">Score</p>
              <p className="text-4xl font-bold text-green-600">{result.score}/{result.total}</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
              <p className="text-gray-600 text-sm mb-2">Percentage</p>
              <p className="text-4xl font-bold text-blue-600">{percentage}%</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
              <p className="text-gray-600 text-sm mb-2">Correct</p>
              <p className="text-4xl font-bold text-purple-600">{result.score}</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border-2 border-red-200">
              <p className="text-gray-600 text-sm mb-2">Wrong</p>
              <p className="text-4xl font-bold text-red-600">{result.total - result.score}</p>
            </div>
          </div>

          <div className="text-center mt-6">
            <div className="inline-flex items-center px-6 py-3 bg-gray-100 rounded-xl">
              <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-700 font-semibold">Time Taken: {timeTaken}m {timeSeconds}s</span>
            </div>
          </div>
        </div>

        {/* Subject-wise Performance */}
        {Object.keys(subjectStats).length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="mr-2">📊</span>
              Subject-wise Performance
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(subjectStats).map(([subject, stats]) => {
                const subjectPercentage = ((stats.correct / stats.total) * 100).toFixed(0)
                return (
                  <div key={subject} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-2">{subject}</h3>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">{stats.correct}/{stats.total} correct</span>
                      <span className={`font-bold ${subjectPercentage >= 60 ? 'text-green-600' : 'text-red-600'}`}>
                        {subjectPercentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${getPerformanceColor(subjectPercentage)}`}
                        style={{width: `${subjectPercentage}%`}}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Answer Key */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">📝</span>
            Answer Key & Explanations
          </h2>
          
          {result.questions.map((q, idx) => {
            const userAnswer = result.answers[idx + 1]
            const isCorrect = userAnswer === q.correct
            const isUnanswered = userAnswer === undefined
            
            return (
              <div 
                key={q.id} 
                className={`p-6 mb-4 rounded-xl border-2 transition-all ${
                  isCorrect 
                    ? 'border-green-500 bg-gradient-to-br from-green-50 to-emerald-50' 
                    : isUnanswered
                    ? 'border-gray-300 bg-gray-50'
                    : 'border-red-500 bg-gradient-to-br from-red-50 to-pink-50'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold">
                        Q{idx + 1}
                      </span>
                      {q.subject && (
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                          {q.subject}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg">{q.text}</h3>
                  </div>
                  <span className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap ml-4 ${
                    isCorrect 
                      ? 'bg-green-500 text-white' 
                      : isUnanswered
                      ? 'bg-gray-400 text-white'
                      : 'bg-red-500 text-white'
                  }`}>
                    {isCorrect ? '✓ Correct' : isUnanswered ? '○ Skipped' : '✗ Wrong'}
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  {q.options.map((opt, i) => {
                    const isCorrectOption = i === q.correct
                    const isUserOption = userAnswer === i
                    
                    return (
                      <div 
                        key={i} 
                        className={`p-4 rounded-lg border-2 transition-all ${
                          isCorrectOption 
                            ? 'bg-green-100 border-green-500 font-semibold' 
                            : isUserOption && !isCorrect
                            ? 'bg-red-100 border-red-500'
                            : 'bg-white border-gray-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-gray-800">{opt}</span>
                          <div className="flex items-center gap-2">
                            {isCorrectOption && (
                              <span className="text-green-600 font-bold">✓ Correct Answer</span>
                            )}
                            {isUserOption && !isCorrect && (
                              <span className="text-red-600 font-bold">Your Answer</span>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
                
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-gray-800 flex items-center">
                      <span className="mr-2">💡</span>
                      Detailed Explanation:
                    </p>
                    <button
                      onClick={() => speak(q.explanation || `The correct answer is ${q.options[q.correct]}. This is the factually accurate response to this question.`)}
                      className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 text-sm font-semibold transition-all transform hover:scale-105 active:scale-95 flex items-center"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                      Listen
                    </button>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    <span className="font-bold text-green-600">Correct Answer: {q.options[q.correct]}</span>
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    {q.explanation || `The correct answer is "${q.options[q.correct]}" because it is the factually accurate response to this question based on established facts and concepts.`}
                  </p>
                  {!isCorrect && !isUnanswered && (
                    <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-700">
                        <span className="font-semibold">Your Answer: </span>{q.options[userAnswer]} - This is incorrect. Please review the explanation above to understand the correct concept.
                      </p>
                    </div>
                  )}
                  {isUnanswered && (
                    <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm text-yellow-700">
                        <span className="font-semibold">Note: </span>You skipped this question. Make sure to attempt all questions in future tests to maximize your score.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/dashboard" 
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 font-semibold shadow-lg transition-all transform hover:scale-105 active:scale-95 text-center"
          >
            Back to Dashboard
          </Link>
          <Link 
            to={`/mock-test/${id}`} 
            className="px-8 py-4 bg-white text-gray-800 border-2 border-gray-300 rounded-xl hover:bg-gray-50 font-semibold shadow-lg transition-all transform hover:scale-105 active:scale-95 text-center"
          >
            Retake Test
          </Link>
        </div>
      </div>
    </div>
  )
}
