import { useState, useEffect } from 'react'
import { 
  Brain, 
  Calendar, 
  Clock, 
  BookOpen, 
  ChevronDown, 
  ChevronUp,
  Download,
  PlayCircle,
  CheckCircle,
  Target,
  Sparkles,
  Loader2,
  AlertCircle,
  Plus,
  Edit3
} from 'lucide-react'
import Card, { CardHeader, CardBody } from '../components/UI/Card'
import Button from '../components/UI/Button'

const AILecturePlan = () => {
  const [expandedDay, setExpandedDay] = useState(null)
  const [loading, setLoading] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState('')
  const [showGenerateModal, setShowGenerateModal] = useState(false)
  const [lecturePlans, setLecturePlans] = useState([])
  const [structuredNotes, setStructuredNotes] = useState([])
  const [topics, setTopics] = useState([])

  // Mock data - in real app, this would come from API
  const mockSyllabusList = [
    { id: 1, subject: 'Data Structures', date: '2024-01-15' },
    { id: 2, subject: 'Algorithm Analysis', date: '2024-01-10' },
    { id: 3, subject: 'Database Systems', date: '2024-01-05' },
    { id: 4, subject: 'Operating Systems', date: '2024-01-02' },
    { id: 5, subject: 'Computer Networks', date: '2023-12-28' },
  ]

  // Initialize with default data
  useEffect(() => {
    // Load saved plans from localStorage or initialize with default
    const savedPlans = localStorage.getItem('lecturePlans')
    const savedNotes = localStorage.getItem('structuredNotes')
    
    if (savedPlans) {
      setLecturePlans(JSON.parse(savedPlans))
    } else {
      // Default plans
      setLecturePlans([
        {
          id: 1,
          day: 'Day 1',
          date: '2024-01-15',
          topic: 'Introduction to Data Structures',
          subject: 'Data Structures',
          duration: '2 hours',
          objectives: ['Understand basic concepts', 'Learn about arrays and linked lists', 'Implement basic operations'],
          materials: ['Slides', 'Code examples', 'Practice problems'],
          progress: 100
        },
        {
          id: 2,
          day: 'Day 2',
          date: '2024-01-16',
          topic: 'Trees and Binary Trees',
          subject: 'Data Structures',
          duration: '2.5 hours',
          objectives: ['Understand tree structures', 'Learn traversal algorithms', 'Implement binary search trees'],
          materials: ['Visual aids', 'Interactive exercises', 'Quizzes'],
          progress: 75
        }
      ])
    }

    if (savedNotes) {
      setStructuredNotes(JSON.parse(savedNotes))
    } else {
      setStructuredNotes([
        {
          id: 1,
          title: 'Data Structures Overview',
          subject: 'Data Structures',
          content: `# Data Structures Overview\n\n## What are Data Structures?\n\nData structures are specialized formats for organizing, processing, retrieving and storing data.\n\n### Key Concepts:\n- **Arrays**: Contiguous memory locations\n- **Linked Lists**: Nodes connected by pointers\n- **Stacks**: LIFO principle\n- **Queues**: FIFO principle\n\n## Time Complexity Analysis\n\nUnderstanding Big O notation is crucial for algorithm analysis.`,
          tags: ['Fundamental', 'Core Concept']
        }
      ])
    }

    setTopics([
      { name: 'Arrays', progress: 100 },
      { name: 'Linked Lists', progress: 90 },
      { name: 'Trees', progress: 75 },
      { name: 'Graphs', progress: 50 },
      { name: 'Dynamic Programming', progress: 25 },
      { name: 'Sorting Algorithms', progress: 10 }
    ])
  }, [])

  // Save to localStorage whenever plans or notes change
  useEffect(() => {
    if (lecturePlans.length > 0) {
      localStorage.setItem('lecturePlans', JSON.stringify(lecturePlans))
    }
  }, [lecturePlans])

  useEffect(() => {
    if (structuredNotes.length > 0) {
      localStorage.setItem('structuredNotes', JSON.stringify(structuredNotes))
    }
  }, [structuredNotes])

  const generateLecturePlan = () => {
    if (!selectedSubject) {
      alert('Please select a subject to generate lecture plan')
      return
    }

    setLoading(true)
    setShowGenerateModal(false)

    // Simulate AI processing with delay
    setTimeout(() => {
      const newPlanId = Date.now()
      const newPlan = {
        id: newPlanId,
        day: `Day ${lecturePlans.length + 1}`,
        date: new Date().toISOString().split('T')[0],
        topic: `AI Generated Lecture for ${selectedSubject}`,
        subject: selectedSubject,
        duration: '2 hours',
        objectives: [
          'Understand fundamental concepts',
          'Learn practical applications',
          'Complete practice exercises',
          'Review key takeaways'
        ],
        materials: [
          'AI-generated slides',
          'Interactive examples',
          'Practice problems',
          'Reference materials'
        ],
        progress: 0,
        isNew: true // Flag to trigger fade-in animation
      }

      const newNote = {
        id: newPlanId,
        title: `${selectedSubject} - AI Generated Notes`,
        subject: selectedSubject,
        content: `# ${selectedSubject}\n\n## AI Generated Lecture Notes\n\nThis content has been generated based on the syllabus uploaded for ${selectedSubject}.\n\n### Key Learning Objectives:\n- Master fundamental concepts\n- Apply knowledge to real-world scenarios\n- Complete assessment exercises\n- Review and reinforce learning\n\n## AI Recommendations:\n- Focus on practical applications\n- Use interactive learning methods\n- Regular assessment and feedback\n- Progressive difficulty levels`,
        tags: ['AI Generated', selectedSubject],
        isNew: true
      }

      // Remove new flags after 2 seconds
      setTimeout(() => {
        setLecturePlans(prev => prev.map(plan => ({ ...plan, isNew: false })))
        setStructuredNotes(prev => prev.map(note => ({ ...note, isNew: false })))
      }, 2000)

      setLecturePlans(prev => [newPlan, ...prev])
      setStructuredNotes(prev => [newNote, ...prev])

      // Update topics progress
      setTopics(prev => [
        ...prev,
        { name: selectedSubject, progress: 0 }
      ])

      setLoading(false)
      alert(`AI Lecture Plan generated for ${selectedSubject}!`)
    }, 2000)
  }

  const handleMarkComplete = (planId) => {
    setLecturePlans(prev =>
      prev.map(plan =>
        plan.id === planId
          ? { ...plan, progress: 100 }
          : plan
      )
    )
  }

  const updateTopicProgress = (topicName, progress) => {
    setTopics(prev =>
      prev.map(topic =>
        topic.name === topicName
          ? { ...topic, progress: Math.min(100, topic.progress + progress) }
          : topic
      )
    )
  }

  const handleStartLecture = (plan) => {
    alert(`Starting lecture: ${plan.topic}`)
    // Update progress
    handleMarkComplete(plan.id)
    updateTopicProgress(plan.subject, 25)
  }

  const handleDeletePlan = (planId) => {
    if (window.confirm('Are you sure you want to delete this lecture plan?')) {
      setLecturePlans(prev => prev.filter(plan => plan.id !== planId))
    }
  }

  const handleEditNote = (noteId) => {
    const note = structuredNotes.find(n => n.id === noteId)
    const newContent = prompt('Edit note content:', note.content)
    if (newContent) {
      setStructuredNotes(prev =>
        prev.map(n =>
          n.id === noteId
            ? { ...n, content: newContent }
            : n
        )
      )
    }
  }

  const calculateStats = () => {
    const totalLectures = lecturePlans.length
    const completedLectures = lecturePlans.filter(p => p.progress === 100).length
    const totalHours = lecturePlans.reduce((sum, plan) => {
      const hours = parseFloat(plan.duration) || 0
      return sum + hours
    }, 0)

    return { totalLectures, completedLectures, totalHours: totalHours.toFixed(1) }
  }

  const stats = calculateStats()

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Lecture Plan</h1>
          <p className="text-gray-600">AI-generated lecture plans and structured notes</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="mr-2" size={20} />
            Export Plan
          </Button>
          <Button onClick={() => setShowGenerateModal(true)}>
            <Brain className="mr-2" size={20} />
            Generate New Plan
          </Button>
        </div>
      </div>

      {/* Generate Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 animate-slide-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Sparkles className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Generate AI Lecture Plan</h2>
                <p className="text-gray-600">Select a subject to generate</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Subject
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="input-field w-full"
                >
                  <option value="">Choose a subject</option>
                  {mockSyllabusList.map((syllabus) => (
                    <option key={syllabus.id} value={syllabus.subject}>
                      {syllabus.subject} (Uploaded: {syllabus.date})
                    </option>
                  ))}
                </select>
                <p className="text-sm text-gray-500 mt-2">
                  Select from your uploaded syllabus
                </p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <Brain className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="font-medium text-gray-900">AI will generate:</p>
                    <ul className="text-sm text-gray-600 mt-1 space-y-1">
                      <li>• Weekly lecture schedule</li>
                      <li>• Learning objectives</li>
                      <li>• Teaching materials</li>
                      <li>• Structured notes</li>
                      <li>• Progress tracking</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowGenerateModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={generateLecturePlan}
                  disabled={!selectedSubject || loading}
                  className="flex-1"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 animate-spin" size={20} />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2" size={20} />
                      Generate Plan
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-100 rounded-full"></div>
            <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
          </div>
          <p className="mt-6 text-lg font-medium text-gray-900">AI is generating your lecture plan...</p>
          <p className="text-gray-600 mt-2">This may take a few moments</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lecture Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Lecture Plans</h2>
                  <div className="flex items-center gap-2 text-blue-600">
                    <Calendar size={20} />
                    <span>Total: {lecturePlans.length} plans</span>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                {lecturePlans.length === 0 ? (
                  <div className="text-center py-12 animate-fade-in">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Brain className="text-blue-600" size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">No Lecture Plans Yet</h3>
                    <p className="text-gray-600 mb-6">Generate your first AI lecture plan to get started</p>
                    <Button onClick={() => setShowGenerateModal(true)}>
                      <Brain className="mr-2" size={20} />
                      Generate First Plan
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {lecturePlans.map((plan, index) => (
                      <div
                        key={plan.id}
                        className={`border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all duration-300 ${plan.isNew ? 'animate-fade-in scale-[1.02]' : 'animate-fade-in'}`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div 
                          className="p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-300"
                          onClick={() => setExpandedDay(expandedDay === plan.id ? null : plan.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 ${plan.progress === 100 ? 'bg-gradient-to-br from-green-500 to-emerald-500' : 'bg-gradient-to-br from-blue-500 to-indigo-500'} rounded-lg flex items-center justify-center text-white font-bold transition-all duration-300`}>
                                {plan.day.split(' ')[1]}
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-bold text-gray-900">{plan.topic}</h3>
                                  {plan.isNew && (
                                    <span className="px-2 py-1 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-xs font-medium rounded-full animate-pulse">
                                      NEW
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    {plan.date}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {plan.duration}
                                  </span>
                                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                                    {plan.subject}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <div className="w-32 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className={`h-2 rounded-full transition-all duration-500 ${plan.progress === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500'}`}
                                    style={{ width: `${plan.progress}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium min-w-[40px]">
                                  {plan.progress}%
                                </span>
                              </div>
                              {expandedDay === plan.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </div>
                          </div>
                        </div>
                        
                        {expandedDay === plan.id && (
                          <div className="px-6 pb-6 border-t border-gray-200 pt-6 animate-slide-in">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                  <Target size={18} />
                                  Learning Objectives
                                </h4>
                                <ul className="space-y-2">
                                  {plan.objectives.map((obj, idx) => (
                                    <li key={idx} className="flex items-start gap-2 animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                                      <CheckCircle className="text-green-500 mt-0.5" size={18} />
                                      <span>{obj}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                  <BookOpen size={18} />
                                  Teaching Materials
                                </h4>
                                <ul className="space-y-2">
                                  {plan.materials.map((mat, idx) => (
                                    <li key={idx} className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                      <span>{mat}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                            <div className="flex gap-3 mt-6">
                              <Button 
                                variant="outline" 
                                onClick={() => handleStartLecture(plan)}
                                className="transition-all duration-300 hover:scale-105"
                              >
                                <PlayCircle className="mr-2" size={20} />
                                Start Lecture
                              </Button>
                              <Button 
                                onClick={() => handleMarkComplete(plan.id)}
                                className="transition-all duration-300 hover:scale-105"
                              >
                                Mark as Completed
                              </Button>
                              <button
                                onClick={() => handleDeletePlan(plan.id)}
                                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-300"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>

            {/* Structured Notes */}
            {structuredNotes.length > 0 && (
              <Card className="animate-fade-in">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">Structured Notes</h2>
                    <span className="text-sm text-gray-600">{structuredNotes.length} notes</span>
                  </div>
                </CardHeader>
                <CardBody>
                  <div className="space-y-6">
                    {structuredNotes.map((note, index) => (
                      <div 
                        key={note.id} 
                        className={`border border-gray-200 rounded-xl p-6 transition-all duration-300 hover:shadow-md ${note.isNew ? 'bg-gradient-to-br from-blue-50 to-indigo-50 animate-pulse' : ''}`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-bold text-xl text-gray-900">{note.title}</h3>
                              {note.isNew && (
                                <span className="px-2 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-medium rounded-full animate-bounce">
                                  NEW
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
                                {note.subject}
                              </span>
                              <div className="flex gap-2">
                                {note.tags.map((tag, idx) => (
                                  <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="prose prose-blue max-w-none animate-fade-in">
                          <pre className="whitespace-pre-wrap font-sans text-gray-700 bg-white p-4 rounded-lg border border-gray-200">
                            {note.content}
                          </pre>
                        </div>
                        <div className="flex gap-3 mt-4">
                          <Button variant="outline" size="small" className="transition-all duration-300 hover:scale-105">
                            <Download className="mr-2" size={16} />
                            Download Notes
                          </Button>
                          <Button 
                            size="small" 
                            className="transition-all duration-300 hover:scale-105"
                            onClick={() => handleEditNote(note.id)}
                          >
                            <Edit3 className="mr-2" size={16} />
                            Edit Notes
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            )}
          </div>

          {/* Progress Sidebar */}
          <div className="space-y-6">
            {/* Topic Progress */}
            <Card className="animate-fade-in" style={{ animationDelay: '200ms' }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Topic Progress</h2>
                  <span className="text-sm text-gray-600">{topics.length} topics</span>
                </div>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {topics.map((topic, index) => (
                    <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium text-gray-700">{topic.name}</span>
                        <span className="text-sm font-medium">{topic.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${topic.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Quick Stats */}
            <Card className="animate-fade-in" style={{ animationDelay: '300ms' }}>
              <CardBody>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg animate-fade-in">
                    <div>
                      <p className="text-sm text-gray-600">Total Lectures</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.totalLectures}</p>
                    </div>
                    <Calendar className="text-blue-600" size={24} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <div>
                      <p className="text-sm text-gray-600">Completed</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.completedLectures}</p>
                    </div>
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <div>
                      <p className="text-sm text-gray-600">Hours Covered</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.totalHours}h</p>
                    </div>
                    <Clock className="text-purple-600" size={24} />
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* AI Suggestions */}
            <Card className="animate-fade-in" style={{ animationDelay: '400ms' }}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="text-purple-600" size={20} />
                  <h2 className="text-xl font-bold text-gray-900">AI Suggestions</h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg animate-fade-in">
                    <p className="font-medium text-gray-900">Add practical exercises for Dynamic Programming</p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <p className="font-medium text-gray-900">Include real-world use cases for Graph Algorithms</p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <p className="font-medium text-gray-900">Add interactive quizzes for Arrays topic</p>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card className="animate-fade-in" style={{ animationDelay: '500ms' }}>
              <CardBody>
                <div className="space-y-3">
                  <Button 
                    onClick={() => setShowGenerateModal(true)} 
                    className="w-full transition-all duration-300 hover:scale-105"
                  >
                    <Plus className="mr-2" size={20} />
                    New Lecture Plan
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full transition-all duration-300 hover:scale-105"
                  >
                    <Download className="mr-2" size={20} />
                    Export All Plans
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full transition-all duration-300 hover:scale-105"
                  >
                    <AlertCircle className="mr-2" size={20} />
                    View Analytics
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

export default AILecturePlan