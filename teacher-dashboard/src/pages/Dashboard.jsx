import { 
  FileText, 
  Video, 
  Brain, 
  BarChart3,
  TrendingUp,
  Users,
  Clock,
  ArrowRight,
  Calendar,
  BookOpen,
  Activity,
  Sparkles
} from 'lucide-react'
import Card, { CardHeader, CardBody } from '../components/UI/Card'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState([
    { label: 'Total Subjects', value: '0', icon: <FileText className="text-blue-600" size={24} />, change: '+0', color: 'blue', loading: true },
    { label: 'Uploaded Videos', value: '0', icon: <Video className="text-purple-600" size={24} />, change: '+0', color: 'purple', loading: true },
    { label: 'AI Plans Generated', value: '0', icon: <Brain className="text-green-600" size={24} />, change: '+0', color: 'green', loading: true },
    { label: 'Active Students', value: '0', icon: <Users className="text-orange-600" size={24} />, change: '+0', color: 'orange', loading: true },
  ])

  const [recentActivities, setRecentActivities] = useState([])
  const [upcomingLectures, setUpcomingLectures] = useState([])

  // Fetch data from localStorage
  useEffect(() => {
    const loadDashboardData = () => {
      // Simulate loading delay for animations
      setTimeout(() => {
        // Get syllabus data
        const syllabusData = JSON.parse(localStorage.getItem('syllabusData')) || []
        const uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles')) || []
        
        // Get lecture plans
        const lecturePlans = JSON.parse(localStorage.getItem('lecturePlans')) || []
        
        // Get video data (mock for now)
        const videoData = JSON.parse(localStorage.getItem('videos')) || []
        
        // Calculate stats
        const updatedStats = [...stats]
        updatedStats[0] = {
          ...updatedStats[0],
          value: syllabusData.length.toString(),
          change: `+${syllabusData.filter(s => {
            const uploadDate = new Date(s.date)
            const today = new Date()
            return uploadDate.getMonth() === today.getMonth()
          }).length}`,
          loading: false
        }
        
        updatedStats[1] = {
          ...updatedStats[1],
          value: videoData.length.toString() || '0',
          change: '+0',
          loading: false
        }
        
        updatedStats[2] = {
          ...updatedStats[2],
          value: lecturePlans.length.toString(),
          change: `+${lecturePlans.filter(p => {
            const planDate = new Date(p.date)
            const today = new Date()
            return planDate.getMonth() === today.getMonth()
          }).length}`,
          loading: false
        }
        
        updatedStats[3] = {
          ...updatedStats[3],
          value: '324',
          change: '+12',
          loading: false
        }
        
        setStats(updatedStats)

        // Generate recent activities
        const activities = []
        
        // Add latest syllabus uploads
        if (syllabusData.length > 0) {
          const latestSyllabus = syllabusData[0]
          activities.push({
            title: 'Syllabus Uploaded',
            subject: latestSyllabus.subject,
            time: 'Just now',
            type: 'syllabus',
            icon: <BookOpen className="text-blue-600" size={16} />
          })
        }

        // Add latest lecture plans
        if (lecturePlans.length > 0) {
          const latestPlan = lecturePlans[0]
          activities.push({
            title: 'AI Plan Generated',
            subject: latestPlan.subject || 'New Subject',
            time: 'Recently',
            type: 'ai',
            icon: <Brain className="text-green-600" size={16} />
          })
        }

        // Add uploaded files
        if (uploadedFiles.length > 0) {
          const latestFile = uploadedFiles[0]
          activities.push({
            title: 'File Uploaded',
            subject: latestFile.name,
            time: 'Today',
            type: 'file',
            icon: <FileText className="text-purple-600" size={16} />
          })
        }

        // Add mock activities if needed
        if (activities.length < 3) {
          activities.push(
            {
              title: 'Video Uploaded',
              subject: 'Algorithm Analysis',
              time: 'Yesterday',
              type: 'video',
              icon: <Video className="text-red-600" size={16} />
            },
            {
              title: 'Important Questions Added',
              subject: 'Operating Systems',
              time: '2 days ago',
              type: 'questions',
              icon: <Activity className="text-orange-600" size={16} />
            }
          )
        }

        setRecentActivities(activities.slice(0, 4))

        // Generate upcoming lectures from plans
        const upcoming = lecturePlans
          .filter(plan => plan.progress < 100)
          .slice(0, 3)
          .map((plan, index) => ({
            title: plan.subject || 'Lecture',
            topic: plan.topic,
            time: `${9 + index}:00 AM`,
            duration: plan.duration || '2 hours',
            date: plan.date
          }))

        // Add mock lectures if needed
        if (upcoming.length < 3) {
          upcoming.push(
            {
              title: 'Data Structures',
              topic: 'Binary Trees',
              time: '10:00 AM',
              duration: '2 hours',
              date: 'Today'
            },
            {
              title: 'Algorithms',
              topic: 'Dynamic Programming',
              time: '2:00 PM',
              duration: '1.5 hours',
              date: 'Today'
            },
            {
              title: 'Database Systems',
              topic: 'Normalization',
              time: '4:30 PM',
              duration: '2 hours',
              date: 'Tomorrow'
            }
          )
        }

        setUpcomingLectures(upcoming.slice(0, 3))
      }, 800) // Delay for staggered animation
    }

    loadDashboardData()
    
    // Refresh data every 30 seconds
    const interval = setInterval(loadDashboardData, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const quickActions = [
    {
      title: 'Generate AI Plan',
      description: 'Create lecture plan',
      icon: <Brain className="text-white" size={24} />,
      color: 'from-blue-500 to-indigo-600',
      hoverColor: 'from-blue-600 to-indigo-700',
      onClick: () => navigate('/ai-lecture-plan')
    },
    {
      title: 'Upload Syllabus',
      description: 'Add new syllabus',
      icon: <FileText className="text-white" size={24} />,
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'from-green-600 to-emerald-700',
      onClick: () => navigate('/upload-syllabus')
    },
    {
      title: 'Upload Video',
      description: 'Record lecture',
      icon: <Video className="text-white" size={24} />,
      color: 'from-purple-500 to-pink-600',
      hoverColor: 'from-purple-600 to-pink-700',
      onClick: () => navigate('/upload-videos')
    }
  ]

  const getTimeOfDay = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'morning'
    if (hour < 18) return 'afternoon'
    return 'evening'
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-slide-in" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <Sparkles className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Good {getTimeOfDay()}, Teacher!</h1>
              <p className="text-gray-600">Here's what's happening today.</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-blue-600 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <Clock size={20} />
          <span className="font-medium">
            Last updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="animate-fade-in"
            style={{ animationDelay: `${300 + (index * 100)}ms` }}
          >
            <Card className="h-full transform transition-all duration-500 hover:scale-[1.02] hover:shadow-lg">
              <CardBody>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    {stat.loading ? (
                      <div className="h-8 w-24 bg-gray-200 rounded-lg animate-pulse mt-1"></div>
                    ) : (
                      <p className="text-2xl font-bold text-gray-900 mt-1 animate-count-up">
                        {stat.value}
                      </p>
                    )}
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp size={16} className="text-green-500 animate-pulse" />
                      {stat.loading ? (
                        <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                      ) : (
                        <span className="text-sm text-green-600 font-medium">
                          {stat.change} this month
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}-50 animate-bounce-in`} style={{ animationDelay: `${500 + (index * 100)}ms` }}>
                    {stat.icon}
                  </div>
                </div>
                {!stat.loading && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-1.5 rounded-full transition-all duration-1000"
                        style={{ width: `${(parseInt(stat.value) / 100) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="animate-fade-in" style={{ animationDelay: '700ms' }}>
          <Card className="h-full transform transition-all duration-300 hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Recent Activities</h2>
                <button 
                  onClick={() => navigate('/ai-lecture-plan')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1 transition-colors"
                >
                  View All
                  <ArrowRight size={16} />
                </button>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {recentActivities.length === 0 ? (
                  <div className="text-center py-8 animate-fade-in">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Activity className="text-gray-400" size={24} />
                    </div>
                    <p className="text-gray-600">No recent activities</p>
                    <p className="text-sm text-gray-500 mt-1">Start by uploading a syllabus</p>
                  </div>
                ) : (
                  recentActivities.map((activity, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-all duration-300 animate-slide-in"
                      style={{ animationDelay: `${800 + (index * 100)}ms` }}
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        {activity.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{activity.title}</h3>
                        <p className="text-sm text-gray-600 truncate">{activity.subject}</p>
                      </div>
                      <span className="text-sm text-gray-500 whitespace-nowrap flex-shrink-0">
                        {activity.time}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Upcoming Lectures */}
        <div className="animate-fade-in" style={{ animationDelay: '800ms' }}>
          <Card className="h-full transform transition-all duration-300 hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Upcoming Lectures</h2>
                <div className="flex items-center gap-2 text-blue-600 text-sm">
                  <Calendar size={16} />
                  <span>Today</span>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {upcomingLectures.length === 0 ? (
                  <div className="text-center py-8 animate-fade-in">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="text-blue-400" size={24} />
                    </div>
                    <p className="text-gray-600">No upcoming lectures</p>
                    <p className="text-sm text-gray-500 mt-1">Schedule lectures in AI Plan section</p>
                  </div>
                ) : (
                  upcomingLectures.map((lecture, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 animate-slide-in"
                      style={{ animationDelay: `${900 + (index * 100)}ms` }}
                    >
                      <div>
                        <h3 className="font-bold text-gray-900">{lecture.title}</h3>
                        <p className="text-sm text-gray-600">{lecture.topic}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs px-2 py-1 bg-white/50 text-gray-700 rounded">
                            {lecture.date}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">{lecture.time}</p>
                        <p className="text-sm text-gray-600">{lecture.duration}</p>
                        <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                          Start Prep
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="animate-fade-in" style={{ animationDelay: '1000ms' }}>
        <Card className="transform transition-all duration-300 hover:shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Quick Actions</h2>
              <div className="flex items-center gap-2 text-blue-600">
                <Sparkles size={20} />
                <span className="text-sm">Get Started</span>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className={`flex items-center gap-3 p-4 bg-gradient-to-r ${action.color} rounded-xl hover:${action.hoverColor} transition-all duration-500 transform hover:scale-[1.02] hover:shadow-lg animate-fade-in`}
                  style={{ animationDelay: `${1100 + (index * 100)}ms` }}
                >
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                    {action.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-white">{action.title}</h3>
                    <p className="text-sm text-white/80">{action.description}</p>
                  </div>
                  <ArrowRight className="ml-auto text-white/60" size={20} />
                </button>
              ))}
            </div>
            
            
          </CardBody>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard