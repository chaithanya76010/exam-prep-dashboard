import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Leaderboard({ user, onLogout }) {
  const [leaderboardData, setLeaderboardData] = useState([])
  const [filter, setFilter] = useState('overall')
  const [currentUserRank, setCurrentUserRank] = useState(null)

  // Generate dummy user data with scores
  useEffect(() => {
    const users = [
      { id: 1, name: 'Student Demo', email: 'student@exam.com', totalMarks: 850, testsTaken: 12, avgScore: 78 },
      { id: 2, name: 'Rahul Kumar', email: 'rahul@example.com', totalMarks: 920, testsTaken: 15, avgScore: 85 },
      { id: 3, name: 'Priya Sharma', email: 'priya@example.com', totalMarks: 880, testsTaken: 14, avgScore: 82 },
      { id: 4, name: 'Amit Patel', email: 'amit@example.com', totalMarks: 950, testsTaken: 16, avgScore: 88 },
      { id: 5, name: 'Sneha Reddy', email: 'sneha@example.com', totalMarks: 890, testsTaken: 13, avgScore: 83 },
      { id: 6, name: 'Vikram Singh', email: 'vikram@example.com', totalMarks: 870, testsTaken: 14, avgScore: 80 },
      { id: 7, name: 'Anjali Gupta', email: 'anjali@example.com', totalMarks: 910, testsTaken: 15, avgScore: 84 },
      { id: 8, name: 'Rohan Verma', email: 'rohan@example.com', totalMarks: 840, testsTaken: 12, avgScore: 77 },
      { id: 9, name: 'Neha Joshi', email: 'neha@example.com', totalMarks: 900, testsTaken: 14, avgScore: 83 },
      { id: 10, name: 'Karan Mehta', email: 'karan@example.com', totalMarks: 860, testsTaken: 13, avgScore: 79 },
    ]

    // Update current user's data if they exist in the list
    const userIndex = users.findIndex(u => u.email === user.email)
    if (userIndex !== -1) {
      users[userIndex] = {
        ...users[userIndex],
        name: user.name,
        totalMarks: user.totalMarks || users[userIndex].totalMarks,
        testsTaken: user.testsTaken || users[userIndex].testsTaken,
        avgScore: user.avgScore || users[userIndex].avgScore
      }
    } else if (user.role !== 'admin') {
      // Add new user if not in list
      users.push({
        id: users.length + 1,
        name: user.name,
        email: user.email,
        totalMarks: user.totalMarks || 0,
        testsTaken: user.testsTaken || 0,
        avgScore: user.avgScore || 0
      })
    }

    // Sort by totalMarks in descending order
    const sortedUsers = users.sort((a, b) => b.totalMarks - a.totalMarks)

    // Calculate rank starting from 1 (NOT 0!)
    const rankedUsers = sortedUsers.map((userData, index) => ({
      ...userData,
      rank: index + 1  // FIX: Add 1 to make rank start from 1 instead of 0
    }))

    setLeaderboardData(rankedUsers)

    // Find current user's rank
    const userRank = rankedUsers.find(u => u.email === user.email)
    setCurrentUserRank(userRank)
  }, [user])

  const getRankBadge = (rank) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  const getRankColor = (rank) => {
    if (rank === 1) return 'from-yellow-400 to-yellow-600'
    if (rank === 2) return 'from-gray-300 to-gray-500'
    if (rank === 3) return 'from-orange-400 to-orange-600'
    return 'from-blue-500 to-indigo-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Leaderboard 🏆</h1>
          <p className="text-gray-600">See how you rank against other students</p>
        </div>

        {/* Current User Rank Card */}
        {currentUserRank && currentUserRank.totalMarks > 0 ? (
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-6 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 mb-1">Your Current Rank</p>
                <div className="flex items-center space-x-4">
                  <span className="text-5xl font-bold">{getRankBadge(currentUserRank.rank)}</span>
                  <div>
                    <p className="text-3xl font-bold">Rank {currentUserRank.rank}</p>
                    <p className="text-white/90">out of {leaderboardData.filter(u => u.totalMarks > 0).length} students</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white/80 mb-1">Total Score</p>
                <p className="text-4xl font-bold">{currentUserRank.totalMarks}</p>
                <p className="text-white/90">{currentUserRank.avgScore}% average</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl shadow-xl p-6 mb-8 text-white">
            <div className="flex items-start">
              <div className="flex-shrink-0 text-5xl mr-4">🚀</div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Start Your Journey!</h3>
                <p className="text-white/90 mb-4">
                  You haven't taken any tests yet. Complete your first mock test to see your rank and compete with other students!
                </p>
                <Link 
                  to="/dashboard" 
                  className="inline-flex items-center px-6 py-3 bg-white text-orange-600 rounded-xl font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  Take Your First Test
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b">
            <h2 className="text-2xl font-bold text-gray-800">Top Performers</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Student</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Tests Taken</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Total Marks</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Avg Score</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.filter(student => student.totalMarks > 0).map((student, index) => {
                  const isCurrentUser = student.email === user.email
                  return (
                    <tr 
                      key={student.id}
                      className={`border-b transition-all ${
                        isCurrentUser 
                          ? 'bg-indigo-50 border-indigo-200' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-white bg-gradient-to-br ${getRankColor(student.rank)} shadow-lg`}>
                          {student.rank <= 3 ? getRankBadge(student.rank) : student.rank}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">
                              {student.name}
                              {isCurrentUser && (
                                <span className="ml-2 px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">You</span>
                              )}
                            </p>
                            <p className="text-sm text-gray-500">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                          {student.testsTaken}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-lg font-bold text-gray-800">{student.totalMarks}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center">
                          <div className="w-16 h-16 relative">
                            <svg className="transform -rotate-90 w-16 h-16">
                              <circle
                                cx="32"
                                cy="32"
                                r="28"
                                stroke="#e5e7eb"
                                strokeWidth="6"
                                fill="none"
                              />
                              <circle
                                cx="32"
                                cy="32"
                                r="28"
                                stroke={student.avgScore >= 80 ? '#10b981' : student.avgScore >= 60 ? '#3b82f6' : '#f59e0b'}
                                strokeWidth="6"
                                fill="none"
                                strokeDasharray={`${(student.avgScore / 100) * 175.93} 175.93`}
                                strokeLinecap="round"
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-sm font-bold text-gray-800">{student.avgScore}%</span>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Explanation Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-6 border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            How Ranking Works
          </h3>
          <div className="space-y-3 text-gray-700">
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">1.</span>
              <span>Students are sorted by <strong>Total Marks</strong> in descending order (highest first)</span>
            </p>
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">2.</span>
              <span>Rank starts from <strong>1</strong> (not 0) - Fixed using <code className="bg-white px-2 py-1 rounded text-sm">index + 1</code></span>
            </p>
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">3.</span>
              <span>Top 3 students get special badges: 🥇 Gold, 🥈 Silver, 🥉 Bronze</span>
            </p>
            <p className="flex items-start">
              <span className="text-blue-600 font-bold mr-2">4.</span>
              <span>Rankings update in real-time as you complete more tests</span>
            </p>
          </div>
        </div>

        {/* Code Explanation */}
        <div className="mt-8 bg-gray-900 rounded-2xl shadow-xl p-6 text-white">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Technical Implementation
          </h3>
          <pre className="bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm">
{`// ❌ WRONG: Rank starts from 0
const rank = users.findIndex(u => u.id === userId)
// Result: rank = 0 (for 1st position)

// ✅ CORRECT: Rank starts from 1
const sortedUsers = users.sort((a, b) => 
  b.totalMarks - a.totalMarks
)
const rankedUsers = sortedUsers.map((user, index) => ({
  ...user,
  rank: index + 1  // Add 1 to start from 1
}))
// Result: rank = 1 (for 1st position)`}
          </pre>
        </div>
      </div>
    </div>
  )
}
