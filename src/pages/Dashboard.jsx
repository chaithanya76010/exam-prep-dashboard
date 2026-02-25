import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { api } from '../api'

export default function Dashboard({ user, onLogout }) {
  const [mockTests, setMockTests] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMockTests()
  }, [])

  const fetchMockTests = async () => {
    setLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem('token')
      console.log('Token exists:', !!token)
      console.log('Token value:', token ? token.substring(0, 20) + '...' : 'null')
      
      const tests = await api.getMockTests()
      console.log('Fetched mock tests:', tests)
      if (Array.isArray(tests)) {
        setMockTests(tests)
        setError(null)
      } else {
        console.error('Invalid response format:', tests)
        setError(tests.error || 'Invalid response from server')
      }
    } catch (error) {
      console.error('Error fetching mock tests:', error)
      setError(error.message || 'Failed to load mock tests')
    }
    setLoading(false)
  }

  const filteredTests = filter === 'All' 
    ? mockTests 
    : mockTests.filter(test => test.examType === filter)

  const examTypes = ['All', ...new Set(mockTests.map(test => test.examType))]

  const stats = [
    { 
      label: 'Tests Taken', 
      value: user.testsTaken || '0', 
      icon: '📝', 
      color: 'from-blue-500 to-blue-600', 
      bgColor: 'bg-blue-50',
      showZero: true 
    },
    { 
      label: 'Avg Score', 
      value: user.avgScore ? `${user.avgScore}%` : 'N/A', 
      icon: '🎯', 
      color: 'from-green-500 to-green-600', 
      bgColor: 'bg-green-50',
      showZero: false 
    },
    { 
      label: 'Total Marks', 
      value: user.totalMarks || '0', 
      icon: '⭐', 
      color: 'from-purple-500 to-purple-600', 
      bgColor: 'bg-purple-50',
      showZero: true 
    },
    { 
      label: 'Rank', 
      value: (user.testsTaken && user.testsTaken > 0) ? '#' + calculateRank() : 'N/A', 
      icon: '🏆', 
      color: 'from-orange-500 to-orange-600', 
      bgColor: 'bg-orange-50',
      showZero: false 
    }
  ]

  function calculateRank() {
    const allUsers = [
      { email: 'student@exam.com', totalMarks: 850 },
      { email: 'rahul@example.com', totalMarks: 920 },
      { email: 'priya@example.com', totalMarks: 880 },
      { email: 'amit@example.com', totalMarks: 950 },
      { email: 'sneha@example.com', totalMarks: 890 },
      { email: 'vikram@example.com', totalMarks: 870 },
      { email: 'anjali@example.com', totalMarks: 910 },
      { email: 'rohan@example.com', totalMarks: 840 },
      { email: 'neha@example.com', totalMarks: 900 },
      { email: 'karan@example.com', totalMarks: 860 },
    ]
    
    const userIndex = allUsers.findIndex(u => u.email === user.email)
    if (userIndex !== -1) {
      allUsers[userIndex].totalMarks = user.totalMarks || allUsers[userIndex].totalMarks
    } else if (user.totalMarks > 0) {
      allUsers.push({ email: user.email, totalMarks: user.totalMarks })
    }
    
    const sorted = allUsers.sort((a, b) => b.totalMarks - a.totalMarks)
    const rank = sorted.findIndex(u => u.email === user.email) + 1
    return rank > 0 ? rank : '-'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Welcome back, <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{user.name}</span>! 👋
          </h1>
          <p className="text-gray-600">
            {user.testsTaken && user.testsTaken > 0 
              ? "Ready to ace your exams? Let's continue your preparation journey." 
              : "Get started by taking your first mock test below!"}
          </p>
        </div>

        {/* First Time User Banner */}
        {(!user.testsTaken || user.testsTaken === 0) && (
          <div className="mb-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-6 text-white">
            <div className="flex items-start">
              <div className="flex-shrink-0 text-4xl mr-4">🎯</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Welcome to ExamPrep! 🎉</h3>
                <p className="text-white/90 mb-4">
                  You're just getting started! Take your first mock test to see your performance, 
                  get personalized analytics, and compete on the leaderboard.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center bg-white/20 rounded-lg px-3 py-2">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">Take mock tests</span>
                  </div>
                  <div className="flex items-center bg-white/20 rounded-lg px-3 py-2">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span className="text-sm">Track progress</span>
                  </div>
                  <div className="flex items-center bg-white/20 rounded-lg px-3 py-2">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-sm">Compete & rank</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${stat.bgColor} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl">{stat.icon}</span>
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${stat.color} animate-pulse`}></div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.label}</h3>
              <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Link to="/previous-papers" className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-2xl group-hover:rotate-12 transition-transform">
                📚
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Previous Papers</h3>
                <p className="text-sm text-gray-600">Access past year questions</p>
              </div>
            </div>
          </Link>

          <Link to="/analytics" className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-2xl group-hover:rotate-12 transition-transform">
                📈
              </div>
              <div>
                <h3 className="font-bold text-gray-800">View Analytics</h3>
                <p className="text-sm text-gray-600">Track your progress</p>
              </div>
            </div>
          </Link>

          <div className="bg-gradient-to-br from-orange-500 to-red-500 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer text-white">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                🔥
              </div>
              <div>
                <h3 className="font-bold">5 Day Streak!</h3>
                <p className="text-sm text-white/90">Keep it going</p>
              </div>
            </div>
          </div>
        </div>

        {/* Available Tests */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Available Mock Tests</h2>
            <div className="flex space-x-2">
              {examTypes.map(type => (
                <button 
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-lg transition-all text-sm font-medium ${
                    filter === type 
                      ? 'bg-indigo-600 text-white shadow-lg' 
                      : 'bg-white hover:bg-gray-50 shadow hover:shadow-md'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading mock tests...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-red-50 rounded-2xl shadow-lg border-2 border-red-200">
            <div className="text-6xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold text-red-800 mb-2">Error Loading Tests</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={fetchMockTests}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : filteredTests.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Mock Tests Available</h3>
            <p className="text-gray-600 mb-2">
              {filter === 'All' 
                ? 'No mock tests found. Please check back later or contact admin.' 
                : `No ${filter} tests available. Try selecting a different category.`}
            </p>
            <p className="text-sm text-gray-500">Total tests loaded: {mockTests.length}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTests.map(test => (
              <Link 
                key={test._id} 
                to={`/mock-test/${test._id}`}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 group"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors">
                        {test.name}
                      </h3>
                      <p className="text-sm text-gray-600">{test.examType}</p>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold">
                      📝
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-2">⏱️</span>
                      <span>{Math.floor(test.duration / 60)} min</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-2">📊</span>
                      <span>{test.totalQuestions} questions</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <span className="mr-2">⭐</span>
                      <span>{test.totalMarks} marks</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold">
                      Ready to take
                    </span>
                    <span className="text-indigo-600 font-semibold text-sm group-hover:text-indigo-700">
                      Start Test →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Recent Activity */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { test: 'UPSC Prelims 2023', score: '85%', date: '2 days ago', status: 'excellent' },
              { test: 'SSC CGL Tier 1', score: '72%', date: '5 days ago', status: 'good' },
              { test: 'Banking PO', score: '68%', date: '1 week ago', status: 'average' }
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.status === 'excellent' ? 'bg-green-100 text-green-600' :
                    activity.status === 'good' ? 'bg-blue-100 text-blue-600' :
                    'bg-yellow-100 text-yellow-600'
                  }`}>
                    {activity.status === 'excellent' ? '🌟' : activity.status === 'good' ? '👍' : '📊'}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{activity.test}</p>
                    <p className="text-sm text-gray-600">{activity.date}</p>
                  </div>
                </div>
                <span className={`font-bold text-lg ${
                  activity.status === 'excellent' ? 'text-green-600' :
                  activity.status === 'good' ? 'text-blue-600' :
                  'text-yellow-600'
                }`}>
                  {activity.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
