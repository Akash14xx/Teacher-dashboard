import { useState, useEffect } from 'react'
import { Upload, FileText, File, Image, Trash2, Eye, Calendar, BookOpen, Sparkles } from 'lucide-react'
import Card, { CardHeader, CardBody } from '../components/UI/Card'
import Button from '../components/UI/Button'
import { toast } from 'react-toastify'
import { motion, AnimatePresence } from 'framer-motion'

const UploadSyllabus = () => {
  const [activeTab, setActiveTab] = useState('text')
  const [textContent, setTextContent] = useState('')
  const [subjectName, setSubjectName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)

  // Syllabus history - won't be deleted automatically
  const [syllabusHistory, setSyllabusHistory] = useState(() => {
    // Initialize with default data or load from localStorage
    const saved = localStorage.getItem('syllabusHistory')
    return saved ? JSON.parse(saved) : [
      { id: 1, subject: 'Data Structures', date: '2024-01-15', type: 'PDF', size: '2.4 MB' },
      { id: 2, subject: 'Algorithm Analysis', date: '2024-01-10', type: 'Text', size: '156 KB' },
      { id: 3, subject: 'Database Systems', date: '2024-01-05', type: 'Image', size: '3.1 MB' },
    ]
  })

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('syllabusHistory', JSON.stringify(syllabusHistory))
  }, [syllabusHistory])

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validate file type
    if (activeTab === 'pdf' && !file.type.includes('pdf')) {
      toast.error('Please select a PDF file')
      return
    }

    if (activeTab === 'scan' && !file.type.includes('image')) {
      toast.error('Please select an image file')
      return
    }

    setSelectedFile({
      id: Date.now(),
      name: file.name,
      type: activeTab === 'pdf' ? 'PDF' : 'Image',
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      date: new Date().toISOString().split('T')[0],
      file: file
    })

    toast.success(`${file.name} selected successfully!`)
  }

  const handleUpload = () => {
    if (!subjectName.trim()) {
      toast.error('Please enter subject name')
      return
    }

    if (activeTab === 'text' && !textContent.trim()) {
      toast.error('Please enter syllabus content')
      return
    }

    if ((activeTab === 'pdf' || activeTab === 'scan') && !selectedFile) {
      toast.error('Please select a file to upload')
      return
    }

    setIsLoading(true)

    // Simulate upload process
    setTimeout(() => {
      const newSyllabus = {
        id: Date.now(),
        subject: subjectName,
        date: new Date().toISOString().split('T')[0],
        type: activeTab === 'text' ? 'Text' : activeTab.toUpperCase(),
        size: activeTab === 'text' ? `${Math.ceil(textContent.length / 1024)} KB` : selectedFile.size
      }

      // Add to history
      setSyllabusHistory(prev => [newSyllabus, ...prev])

      // Show success notification
      toast.success(`${subjectName} uploaded successfully!`)

      // Reset form
      setTextContent('')
      setSubjectName('')
      setSelectedFile(null)
      setActiveTab('text')
      setIsLoading(false)
    }, 1500)
  }

  const handleDeleteFromHistory = (id, subject) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete "${subject}" from history?`)
    if (confirmDelete) {
      setSyllabusHistory(prev => prev.filter(item => item.id !== id))
      toast.success('Syllabus deleted from history')
    }
  }

  const getFileIcon = (type) => {
    switch(type.toLowerCase()) {
      case 'pdf':
        return <File className="text-red-600" size={20} />
      case 'image':
        return <Image className="text-green-600" size={20} />
      case 'text':
      default:
        return <FileText className="text-blue-600" size={20} />
    }
  }

  const getTypeBadgeColor = (type) => {
    switch(type.toLowerCase()) {
      case 'pdf':
        return 'bg-red-100 text-red-800'
      case 'image':
        return 'bg-green-100 text-green-800'
      case 'text':
      default:
        return 'bg-blue-100 text-blue-800'
    }
  }

  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.4 }
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
            <BookOpen className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Upload Syllabus</h1>
            <p className="text-gray-600">Upload syllabus in multiple formats</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-blue-600">
          <Sparkles size={20} />
          <span className="font-medium">
            Total in History: <span className="font-bold">{syllabusHistory.length}</span>
          </span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <Card className="transform transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Upload New Syllabus</h2>
                  <div className="flex items-center gap-2 text-blue-600">
                    <Sparkles size={20} />
                    <span className="text-sm">AI Ready</span>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject Name *
                    </label>
                    <div className="relative">
                      <BookOpen className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        value={subjectName}
                        onChange={(e) => setSubjectName(e.target.value)}
                        className="input-field pl-12"
                        placeholder="e.g., Data Structures and Algorithms"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex border-b border-gray-200">
                      {['text', 'pdf', 'scan'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => {
                            setActiveTab(tab)
                            setSelectedFile(null)
                          }}
                          className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                          {tab === 'text' && <FileText className="inline mr-2" size={16} />}
                          {tab === 'pdf' && <File className="inline mr-2" size={16} />}
                          {tab === 'scan' && <Image className="inline mr-2" size={16} />}
                          {tab.charAt(0).toUpperCase() + tab.slice(1)} Upload
                        </button>
                      ))}
                    </div>

                    <div className="mt-4">
                      {activeTab === 'text' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Syllabus Content *
                          </label>
                          <textarea
                            value={textContent}
                            onChange={(e) => setTextContent(e.target.value)}
                            className="input-field h-64"
                            placeholder="Enter syllabus content here..."
                            required
                          />
                          <div className="flex items-center justify-between mt-2">
                            <p className="text-sm text-gray-500">
                              Character count: <span className="font-medium">{textContent.length}</span>
                            </p>
                            <div className="text-sm text-gray-500">
                              AI will analyze this content
                            </div>
                          </div>
                        </div>
                      )}

                      {(activeTab === 'pdf' || activeTab === 'scan') && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className={`border-2 ${selectedFile ? 'border-green-400 bg-green-50' : 'border-dashed border-gray-300 hover:border-blue-400'} rounded-xl p-8 text-center transition-colors duration-300`}
                        >
                          {selectedFile ? (
                            <div className="space-y-4">
                              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                                {getFileIcon(selectedFile.type)}
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{selectedFile.name}</p>
                                <p className="text-sm text-gray-600 mt-1">{selectedFile.size}</p>
                                <div className="flex items-center justify-center gap-2 mt-2 text-sm text-gray-500">
                                  <Calendar size={14} />
                                  {selectedFile.date}
                                </div>
                              </div>
                              <button
                                onClick={() => setSelectedFile(null)}
                                className="text-sm text-red-600 hover:text-red-700"
                              >
                                Remove File
                              </button>
                            </div>
                          ) : (
                            <>
                              {activeTab === 'pdf' ? (
                                <File className="mx-auto text-gray-400 mb-4" size={48} />
                              ) : (
                                <Image className="mx-auto text-gray-400 mb-4" size={48} />
                              )}
                              <p className="text-gray-600 mb-2">
                                {activeTab === 'pdf' 
                                  ? 'Upload PDF syllabus file' 
                                  : 'Upload scanned syllabus images'}
                              </p>
                              <input
                                type="file"
                                id={`${activeTab}-upload`}
                                className="hidden"
                                accept={activeTab === 'pdf' ? '.pdf' : 'image/*'}
                                onChange={handleFileUpload}
                              />
                              <label htmlFor={`${activeTab}-upload`}>
                                <Button variant="outline" className="cursor-pointer">
                                  <Upload className="mr-2" size={20} />
                                  Choose {activeTab === 'pdf' ? 'PDF' : 'Image'} File
                                </Button>
                              </label>
                              <p className="text-sm text-gray-500 mt-2">
                                {activeTab === 'pdf' 
                                  ? 'Max file size: 10MB' 
                                  : 'Supports JPG, PNG, GIF'}
                              </p>
                            </>
                          )}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  <Button 
                    onClick={handleUpload} 
                    className="w-full"
                    disabled={!subjectName.trim() || (activeTab === 'text' && !textContent.trim()) || ((activeTab === 'pdf' || activeTab === 'scan') && !selectedFile) || isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2" size={20} />
                        Upload Syllabus
                      </>
                    )}
                  </Button>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>

        {/* Syllabus History Sidebar */}
        <div className="space-y-6">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Upload History</h2>
                  <span className="text-sm text-gray-600">
                    {syllabusHistory.length} items
                  </span>
                </div>
              </CardHeader>
              <CardBody>
                <AnimatePresence>
                  {syllabusHistory.length === 0 ? (
                    <div className="text-center py-8">
                      <FileText className="mx-auto text-gray-400 mb-3" size={32} />
                      <p className="text-gray-600">No syllabus uploaded yet</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Upload your first syllabus to get started
                      </p>
                    </div>
                  ) : (
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-4"
                    >
                      {syllabusHistory.map((item) => (
                        <motion.div
                          key={item.id}
                          variants={itemVariants}
                          layout
                          className="p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeBadgeColor(item.type)}`}>
                                  {item.type}
                                </span>
                                <span className="text-sm text-gray-500">{item.size}</span>
                              </div>
                              <h3 className="font-bold text-gray-900 mb-1">{item.subject}</h3>
                              <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Calendar size={14} />
                                {item.date}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => {
                                  toast.info('View feature coming soon!')
                                }}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="View Syllabus"
                              >
                                <Eye size={18} />
                              </button>
                              <button 
                                onClick={() => handleDeleteFromHistory(item.id, item.subject)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete from History"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardBody>
            </Card>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardBody>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                    <div>
                      <p className="text-sm text-gray-600">Total in History</p>
                      <p className="text-2xl font-bold text-gray-900">{syllabusHistory.length}</p>
                    </div>
                    <BookOpen className="text-blue-600" size={24} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-green-50 rounded-xl">
                      <p className="text-sm text-gray-600">This Month</p>
                      <p className="text-xl font-bold text-green-600">
                        +{syllabusHistory.filter(item => {
                          const itemDate = new Date(item.date)
                          const now = new Date()
                          return itemDate.getMonth() === now.getMonth() && itemDate.getFullYear() === now.getFullYear()
                        }).length}
                      </p>
                    </div>
                    
                    <div className="p-3 bg-purple-50 rounded-xl">
                      <p className="text-sm text-gray-600">AI Ready</p>
                      <p className="text-xl font-bold text-purple-600">{syllabusHistory.length}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 pt-2 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">📄 PDF Files</span>
                      <span className="font-bold text-gray-900">
                        {syllabusHistory.filter(item => item.type === 'PDF').length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">📝 Text Files</span>
                      <span className="font-bold text-gray-900">
                        {syllabusHistory.filter(item => item.type === 'Text').length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">🖼️ Image Files</span>
                      <span className="font-bold text-gray-900">
                        {syllabusHistory.filter(item => item.type === 'Image').length}
                      </span>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default UploadSyllabus