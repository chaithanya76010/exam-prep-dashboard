import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { syllabusData } from '../data/syllabusData'
import Navbar from '../components/Navbar'

export default function SyllabusSelection({ user }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedTopic, setSelectedTopic] = useState(null)
  
  const examData = syllabusData[id]
  
  if (!examData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Exam not found</h2>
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

  const handleTopicSelect = (topicId) => {
    navigate(`/mock-test/${id}?topic=${topicId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar user={user} />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="mb-4 flex items-center text-indigo-600 hover:text-indigo-700 font-semibold"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </button>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {examData.name}
          </h1>
          <p className="text-gray-600 text-lg">
            Select a syllabus topic to start your practice test
          </p>
        </div>

        {/* Syllabus Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {examData.topics.map((topic) => (
            <div
              key={topic.id}
              onClick={() => handleTopicSelect(topic.id)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer overflow-hidden group"
            >
              {/* Top border gradient */}
              <div className="h-3 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
              
              <div className="p-8">
                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {topic.icon}
                </div>

                {/* Topic Name */}
                <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  {topic.name}
                </h2>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-6">
                  {topic.description}
                </p>

                {/* Question Count */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="font-semibold text-gray-800">{topic.questionCount}</span>
                    <span className="ml-1">Questions</span>
                  </div>
                  
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white group-hover:rotate-3 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full Test Option */}
        <div className="mt-12">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">🎯 Full Test</h3>
                <p className="text-indigo-100 text-lg">
                  Want to take a complete test with all topics? Start here!
                </p>
              </div>
              <button
                onClick={() => navigate(`/mock-test/${id}`)}
                className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-gray-50 transition-all transform hover:scale-105 whitespace-nowrap ml-4"
              >
                Start Full Test →
              </button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <div className="text-3xl mb-2">⏱️</div>
            <h4 className="font-bold text-gray-800 mb-1">Flexible Timing</h4>
            <p className="text-sm text-gray-600">Choose your own pace or timed test</p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl border border-green-200">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-bold text-gray-800 mb-1">Instant Results</h4>
            <p className="text-sm text-gray-600">Get detailed analysis of your performance</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-xl border border-purple-200">
            <div className="text-3xl mb-2">🎓</div>
            <h4 className="font-bold text-gray-800 mb-1">Learn & Improve</h4>
            <p className="text-sm text-gray-600">View explanations for all questions</p>
          </div>
        </div>
      </div>
    </div>
  )
}
