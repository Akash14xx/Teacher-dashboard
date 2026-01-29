import axios from 'axios'

const API_BASE_URL = 'https://api.edutech-pro.com/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('teacher_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('teacher_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const teacherAPI = {
  // Auth
  login: (credentials) => api.post('/auth/login', credentials),
  
  // Syllabus
  uploadSyllabus: (data) => api.post('/syllabus/upload', data),
  getSyllabus: () => api.get('/syllabus'),
  deleteSyllabus: (id) => api.delete(`/syllabus/${id}`),
  
  // AI Lecture Plan
  generatePlan: (syllabusId) => api.post(`/ai/generate-plan/${syllabusId}`),
  getLecturePlan: (planId) => api.get(`/ai/lecture-plan/${planId}`),
  
  // Videos
  uploadVideo: (formData) => api.post('/videos/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getVideos: () => api.get('/videos'),
  
  // Important Questions
  generateQuestions: (topic) => api.post('/ai/generate-questions', { topic }),
  getQuestions: () => api.get('/questions'),
  
  // Analytics
  getDashboardStats: () => api.get('/analytics/dashboard'),
}

export default api