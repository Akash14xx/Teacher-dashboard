import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import UploadSyllabus from './pages/UploadSyllabus'
import AILecturePlan from './pages/AILecturePlan'
import UploadVideos from './pages/UploadVideos'
import ImportantQuestions from './pages/ImportantQuestions'
import Login from './pages/Login'
import './index.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check authentication status
    const token = localStorage.getItem('teacher_token')
    setIsAuthenticated(!!token)
    setLoading(false)
  }, [])

  const handleLogin = (token) => {
    localStorage.setItem('teacher_token', token)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('teacher_token')
    setIsAuthenticated(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          !isAuthenticated ? 
          <Login onLogin={handleLogin} /> : 
          <Navigate to="/dashboard" />
        } />
        <Route path="/*" element={
          isAuthenticated ? 
          <Layout onLogout={handleLogout} /> : 
          <Navigate to="/login" />
        }>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="upload-syllabus" element={<UploadSyllabus />} />
          <Route path="ai-lecture-plan" element={<AILecturePlan />} />
          <Route path="upload-videos" element={<UploadVideos />} />
          <Route path="important-questions" element={<ImportantQuestions />} />
          <Route index element={<Navigate to="/dashboard" />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App