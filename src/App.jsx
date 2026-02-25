import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import SyllabusSelection from './pages/SyllabusSelection'
import MockTest from './pages/MockTest'
import TestResult from './pages/TestResult'
import PreviousPapers from './pages/PreviousPapers'
import Analytics from './pages/Analytics'
import AdminPanel from './pages/AdminPanel'
import Leaderboard from './pages/Leaderboard'
import StudyMaterials from './pages/StudyMaterials'

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) setUser(JSON.parse(savedUser))
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/previous-papers" element={user ? <PreviousPapers user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/study-materials" element={user ? <StudyMaterials user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/syllabus/:id" element={user ? <SyllabusSelection user={user} /> : <Navigate to="/login" />} />
        <Route path="/mock-test/:id" element={user ? <MockTest user={user} /> : <Navigate to="/login" />} />
        <Route path="/result/:id" element={user ? <TestResult user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/analytics" element={user ? <Analytics user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/leaderboard" element={user ? <Leaderboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/admin" element={
          user?.role === 'admin' 
            ? <AdminPanel user={user} onLogout={handleLogout} /> 
            : user 
              ? <Navigate to="/dashboard" /> 
              : <Navigate to="/login" />
        } />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
