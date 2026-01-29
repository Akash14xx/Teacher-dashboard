import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FileQuestion, 
  Download, 
  Filter, 
  BookOpen,
  Target,
  Star,
  AlertCircle,
  Clock,
  Copy,
  Printer,
  ChevronDown,
  Sparkles,
  Award,
  Brain,
  TrendingUp
} from 'lucide-react'
import Card, { CardHeader, CardBody } from '../components/UI/Card'
import Button from '../components/UI/Button'

const ImportantQuestions = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [expandedQuestion, setExpandedQuestion] = useState(null)

  const subjects = ['Data Structures', 'Algorithms', 'Database Systems', 'Operating Systems', 'Computer Networks']

  const questions = {
    short: [
      {
        id: 1,
        question: 'Explain the concept of Big O notation and its significance in algorithm analysis.',
        subject: 'Algorithms',
        marks: 5,
        weightage: 'High',
        tags: ['Analysis', 'Complexity'],
        difficulty: 'Medium'
      },
      {
        id: 2,
        question: 'What are the different types of tree traversals? Explain with examples.',
        subject: 'Data Structures',
        marks: 5,
        weightage: 'High',
        tags: ['Traversal', 'Trees'],
        difficulty: 'Easy'
      },
      {
        id: 3,
        question: 'Define ACID properties in database systems with brief explanations.',
        subject: 'Database Systems',
        marks: 5,
        weightage: 'Very High',
        tags: ['Properties', 'Transactions'],
        difficulty: 'Medium'
      }
    ],
    medium: [
      {
        id: 4,
        question: 'Compare and contrast BFS and DFS algorithms. Provide real-world applications for each.',
        subject: 'Algorithms',
        marks: 10,
        weightage: 'High',
        tags: ['Graphs', 'Search'],
        difficulty: 'Medium'
      },
      {
        id: 5,
        question: 'Explain the process of database normalization up to 3NF with suitable examples.',
        subject: 'Database Systems',
        marks: 10,
        weightage: 'Very High',
        tags: ['Normalization', 'Design'],
        difficulty: 'Hard'
      },
      {
        id: 6,
        question: 'Describe different CPU scheduling algorithms and their performance metrics.',
        subject: 'Operating Systems',
        marks: 10,
        weightage: 'High',
        tags: ['Scheduling', 'Performance'],
        difficulty: 'Medium'
      }
    ],
    long: [
      {
        id: 7,
        question: 'Design and implement a complete solution for the Traveling Salesman Problem using Dynamic Programming. Analyze time and space complexity.',
        subject: 'Algorithms',
        marks: 20,
        weightage: 'Very High',
        tags: ['DP', 'Optimization'],
        difficulty: 'Hard'
      },
      {
        id: 8,
        question: 'Explain the complete working of the TCP/IP protocol stack with detailed packet flow diagrams. Include all layers and their functions.',
        subject: 'Computer Networks',
        marks: 20,
        weightage: 'High',
        tags: ['Protocols', 'Layers'],
        difficulty: 'Hard'
      },
      {
        id: 9,
        question: 'Compare different memory management techniques in operating systems. Include paging, segmentation, and virtual memory with examples.',
        subject: 'Operating Systems',
        marks: 20,
        weightage: 'Very High',
        tags: ['Memory', 'Management'],
        difficulty: 'Hard'
      }
    ]
  }

  const categories = [
    { id: 'all', label: 'All Questions', count: 9, icon: <FileQuestion size={18} /> },
    { id: 'short', label: 'Short Answer', count: 3, icon: <Clock size={18} /> },
    { id: 'medium', label: 'Medium Answer', count: 3, icon: <BookOpen size={18} /> },
    { id: 'long', label: 'Long Answer', count: 3, icon: <Target size={18} /> }
  ]

  const getQuestionsByCategory = () => {
    if (selectedCategory === 'all') {
      return [...questions.short, ...questions.medium, ...questions.long]
    }
    return questions[selectedCategory]
  }

  const filteredQuestions = getQuestionsByCategory().filter(q => 
    selectedSubject === 'all' || q.subject === selectedSubject
  )

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Easy': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'Hard': 'bg-red-100 text-red-800'
    }
    return colors[difficulty] || 'bg-gray-100 text-gray-800'
  }

  const getWeightageColor = (weightage) => {
    const colors = {
      'High': 'bg-blue-100 text-blue-800',
      'Very High': 'bg-purple-100 text-purple-800'
    }
    return colors[weightage] || 'bg-gray-100 text-gray-800'
  }

  const handleDownloadPDF = () => {
    alert('Downloading PDF with all questions...')
    // Implement PDF download logic
  }

  const handleCopyQuestion = (question) => {
    navigator.clipboard.writeText(question)
    alert('Question copied to clipboard!')
  }

  const toggleQuestion = (id) => {
    setExpandedQuestion(expandedQuestion === id ? null : id)
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  }

  const questionItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  }

  const expandVariants = {
    collapsed: { 
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    expanded: { 
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div 
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <motion.div 
            className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <FileQuestion className="text-white" size={24} />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Important Questions</h1>
            <p className="text-gray-600">AI-generated important questions for university exams</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={20} />
            Filter
          </Button>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button onClick={handleDownloadPDF} className="flex items-center gap-2">
              <Download size={20} />
              Download PDF
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="space-y-6">
          <motion.div variants={cardVariants}>
            <Card>
              <CardHeader>
                <h2 className="text-xl font-bold text-gray-900">Categories</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-2">
                  {categories.map((cat, index) => (
                    <motion.button
                      key={cat.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-300 ${selectedCategory === cat.id ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500' : 'hover:bg-gray-50'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${selectedCategory === cat.id ? 'bg-blue-100' : 'bg-gray-100'}`}>
                          {cat.icon}
                        </div>
                        <span className="font-medium">{cat.label}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-sm ${selectedCategory === cat.id ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-700'}`}>
                        {cat.count}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>

          <motion.div variants={cardVariants}>
            <Card>
              <CardHeader>
                <h2 className="text-xl font-bold text-gray-900">Subjects</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-2">
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedSubject('all')}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-300 ${selectedSubject === 'all' ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500' : 'hover:bg-gray-50'}`}
                  >
                    All Subjects
                  </motion.button>
                  {subjects.map((subject, index) => (
                    <motion.button
                      key={subject}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + index * 0.05, duration: 0.3 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedSubject(subject)}
                      className={`w-full text-left p-3 rounded-lg transition-all duration-300 ${selectedSubject === subject ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500' : 'hover:bg-gray-50'}`}
                    >
                      {subject}
                    </motion.button>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={cardVariants}>
            <Card>
              <CardBody>
                <div className="space-y-4">
                  {[
                    { icon: <Target className="text-blue-600" size={20} />, title: 'Exam Focus', desc: 'High weightage questions', color: 'from-blue-50 to-indigo-50' },
                    { icon: <Star className="text-green-600" size={20} />, title: 'Important', desc: 'Frequently asked', color: 'from-green-50 to-emerald-50' },
                    { icon: <AlertCircle className="text-red-600" size={20} />, title: 'Critical', desc: 'Must study topics', color: 'from-red-50 to-pink-50' }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className={`p-3 bg-gradient-to-r ${stat.color} rounded-lg`}
                    >
                      <div className="flex items-center gap-3">
                        {stat.icon}
                        <div>
                          <p className="font-medium text-gray-900">{stat.title}</p>
                          <p className="text-sm text-gray-600">{stat.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>

        {/* Questions List */}
        <div className="lg:col-span-3 space-y-6">
          {/* Stats Bar */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: <FileQuestion className="text-blue-600" size={24} />, label: 'Total Questions', value: filteredQuestions.length, color: 'from-blue-50 to-indigo-50' },
              { icon: <Brain className="text-green-600" size={24} />, label: 'AI Generated', value: filteredQuestions.length, color: 'from-green-50 to-emerald-50' },
              { icon: <Award className="text-purple-600" size={24} />, label: 'Total Marks', value: filteredQuestions.reduce((sum, q) => sum + q.marks, 0), color: 'from-purple-50 to-pink-50' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                custom={index}
                whileHover={{ scale: 1.03, y: -3 }}
                className={`p-4 bg-gradient-to-r ${stat.color} rounded-xl`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  {stat.icon}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={cardVariants}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {selectedCategory === 'all' ? 'All Questions' : 
                       selectedCategory === 'short' ? 'Short Answer Questions' :
                       selectedCategory === 'medium' ? 'Medium Answer Questions' : 'Long Answer Questions'}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {filteredQuestions.length} questions • {selectedSubject === 'all' ? 'All Subjects' : selectedSubject}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} />
                    <span>Updated: Today</span>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <AnimatePresence mode="wait">
                  {filteredQuestions.length === 0 ? (
                    <motion.div
                      key="no-results"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-12"
                    >
                      <motion.div 
                        className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <FileQuestion className="text-gray-400" size={32} />
                      </motion.div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">No Questions Found</h3>
                      <p className="text-gray-600">Try selecting a different category or subject</p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="questions-list"
                      className="space-y-6"
                      initial="hidden"
                      animate="visible"
                      variants={containerVariants}
                    >
                      {filteredQuestions.map((q, index) => (
                        <motion.div
                          key={q.id}
                          variants={questionItemVariants}
                          custom={index}
                          whileHover={{ scale: 1.005, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                          className="border border-gray-200 rounded-xl p-6 transition-all duration-300"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3 flex-wrap">
                                <motion.span 
                                  whileHover={{ scale: 1.05 }}
                                  className={`px-3 py-1 rounded-full text-sm font-medium ${getWeightageColor(q.weightage)}`}
                                >
                                  {q.weightage} Weightage
                                </motion.span>
                                <motion.span 
                                  whileHover={{ scale: 1.05 }}
                                  className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(q.difficulty)}`}
                                >
                                  {q.difficulty}
                                </motion.span>
                                <motion.span 
                                  whileHover={{ scale: 1.05 }}
                                  className="px-3 py-1 bg-gray-100 text-gray-800 text-sm font-medium rounded-full"
                                >
                                  {q.marks} Marks
                                </motion.span>
                              </div>
                              <h3 className="text-lg font-bold text-gray-900 mb-2">{q.question}</h3>
                              <div className="flex items-center gap-4 text-sm text-gray-600 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <BookOpen size={14} />
                                  {q.subject}
                                </span>
                                <div className="flex gap-2 flex-wrap">
                                  {q.tags.map((tag, idx) => (
                                    <motion.span 
                                      key={idx}
                                      whileHover={{ scale: 1.1 }}
                                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                                    >
                                      {tag}
                                    </motion.span>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <motion.button 
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleCopyQuestion(q.question)}
                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Copy Question"
                              >
                                <Copy size={18} />
                              </motion.button>
                              <motion.button 
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                                title="Print"
                              >
                                <Printer size={18} />
                              </motion.button>
                            </div>
                          </div>
                          
                          {/* AI Suggested Answer (Collapsible) */}
                          <div className="mt-4">
                            <motion.button
                              whileHover={{ scale: 1.01 }}
                              whileTap={{ scale: 0.99 }}
                              onClick={() => toggleQuestion(q.id)}
                              className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                              <span className="font-medium text-gray-900 flex items-center gap-2">
                                <Sparkles size={16} />
                                View AI Suggested Answer
                              </span>
                              <motion.div
                                animate={{ rotate: expandedQuestion === q.id ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <ChevronDown className="text-gray-400" size={20} />
                              </motion.div>
                            </motion.button>
                            
                            <AnimatePresence>
                              {expandedQuestion === q.id && (
                                <motion.div
                                  initial="collapsed"
                                  animate="expanded"
                                  exit="collapsed"
                                  variants={expandVariants}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                                    <div className="flex items-center gap-2 mb-3">
                                      <motion.div
                                        animate={{ rotate: [0, 360] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                      >
                                        <Brain className="text-blue-600" size={20} />
                                      </motion.div>
                                      <h4 className="font-bold text-gray-900">AI Suggested Answer</h4>
                                    </div>
                                    <div className="prose prose-blue max-w-none">
                                      <p className="text-gray-700 mb-3">
                                        <strong>Suggested Answer Structure:</strong> This question typically requires a comprehensive understanding of the topic. 
                                        Start with a clear definition, provide examples, include relevant diagrams if applicable, 
                                        and conclude with real-world applications or significance.
                                      </p>
                                      <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="bg-white p-3 rounded-lg border border-gray-200"
                                      >
                                        <p className="text-gray-800 mb-2">
                                          <strong>Key Points to Include:</strong>
                                        </p>
                                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                                          <li>Clear definition and explanation of core concepts</li>
                                          <li>Examples illustrating the concept</li>
                                          <li>Comparison with related concepts if applicable</li>
                                          <li>Real-world applications and significance</li>
                                          <li>Conclusion summarizing the importance</li>
                                        </ul>
                                      </motion.div>
                                    </div>
                                    <motion.div 
                                      initial={{ opacity: 0 }}
                                      animate={{ opacity: 1 }}
                                      transition={{ delay: 0.2 }}
                                      className="mt-3 flex gap-2"
                                    >
                                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                                        Exam Tip
                                      </span>
                                      <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
                                        Scoring Pattern
                                      </span>
                                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
                                        AI Generated
                                      </span>
                                    </motion.div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardBody>
            </Card>
          </motion.div>

          {/* Exam Tips */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ scale: 1.005 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <TrendingUp className="text-blue-600" size={20} />
                  </motion.div>
                  <h2 className="text-xl font-bold text-gray-900">Exam Preparation Tips</h2>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { icon: <Clock className="text-blue-600" size={18} />, title: 'Time Management', desc: 'Allocate time based on marks weightage. Practice with timer to improve speed.', color: 'from-blue-50 to-blue-100' },
                    { icon: <BookOpen className="text-green-600" size={18} />, title: 'Answer Structuring', desc: 'Use bullet points, diagrams, and proper headings for better presentation.', color: 'from-green-50 to-green-100' },
                    { icon: <Target className="text-purple-600" size={18} />, title: 'Revision Strategy', desc: 'Focus on high-weightage topics first. Revise important formulas and concepts.', color: 'from-purple-50 to-purple-100' }
                  ].map((tip, index) => (
                    <motion.div
                      key={tip.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      whileHover={{ scale: 1.05, y: -3 }}
                      className={`p-4 bg-gradient-to-br ${tip.color} rounded-xl`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {tip.icon}
                        <h3 className="font-bold text-gray-900">{tip.title}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{tip.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default ImportantQuestions