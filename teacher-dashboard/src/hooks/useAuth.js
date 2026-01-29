import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const useAuth = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('teacher_token')
    if (token) {
      // Verify token with backend
      // For demo, we'll set a mock user
      setUser({
        id: '1',
        name: 'Teacher John',
        email: 'teacher@university.edu',
        role: 'professor'
      })
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      // Call login API
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      
      const data = await response.json()
      
      if (data.token) {
        localStorage.setItem('teacher_token', data.token)
        setUser(data.user)
        navigate('/dashboard')
        return { success: true }
      }
      
      return { success: false, error: data.message }
    } catch (error) {
      return { success: false, error: 'Login failed' }
    }
  }

  const logout = () => {
    localStorage.removeItem('teacher_token')
    setUser(null)
    navigate('/login')
  }

  return { user, loading, login, logout }
}