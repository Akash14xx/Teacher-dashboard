import { useState, useEffect } from 'react'
import { 
  Upload, 
  Video as VideoIcon, 
  Play, 
  Clock, 
  Eye, 
  Trash2,
  Search,
  Filter,
  Calendar,
  FileText,
  Sparkles,
  CheckCircle,
  Zap,
  Film
} from 'lucide-react'
import Card, { CardHeader, CardBody } from '../components/UI/Card'
import Button from '../components/UI/Button'
import { toast } from 'react-toastify'
import { motion, AnimatePresence } from 'framer-motion'

const UploadVideos = () => {
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    topic: '',
    description: '',
    videoFile: null
  })

  const [uploadedVideos, setUploadedVideos] = useState(() => {
    const saved = localStorage.getItem('uploadedVideos')
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Introduction to Data Structures', subject: 'Data Structures', topic: 'Arrays', duration: '45:30', views: 245, date: '2024-01-15', thumbnail: 'ds' },
      { id: 2, title: 'Binary Trees Explained', subject: 'Data Structures', topic: 'Trees', duration: '58:15', views: 189, date: '2024-01-14', thumbnail: 'tree' },
      { id: 3, title: 'Graph Algorithms', subject: 'Algorithms', topic: 'Graphs', duration: '1:05:45', views: 312, date: '2024-01-13', thumbnail: 'graph' },
    ]
  })

  const [isUploading, setIsUploading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [hoveredVideo, setHoveredVideo] = useState(null)

  const subjects = ['Data Structures', 'Algorithms', 'Database Systems', 'Operating Systems', 'Computer Networks']
  const topics = ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting', 'Normalization']

  // Save videos to localStorage
  useEffect(() => {
    localStorage.setItem('uploadedVideos', JSON.stringify(uploadedVideos))
  }, [uploadedVideos])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, videoFile: file }))
      toast.success(`${file.name} selected!`)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.title || !formData.subject || !formData.topic) {
      toast.error('Please fill in all required fields')
      return
    }

    if (!formData.videoFile) {
      toast.error('Please select a video file')
      return
    }

    setIsUploading(true)

    setTimeout(() => {
      const newVideo = {
        id: Date.now(),
        title: formData.title,
        subject: formData.subject,
        topic: formData.topic,
        duration: '00:00',
        views: 0,
        date: new Date().toISOString().split('T')[0],
        thumbnail: 'new',
        description: formData.description,
        isNew: true
      }

      setUploadedVideos(prev => [newVideo, ...prev])
      
      setFormData({
        title: '',
        subject: '',
        topic: '',
        description: '',
        videoFile: null
      })
      
      setIsUploading(false)
      
      toast.success(
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
            <CheckCircle className="text-white" size={20} />
          </div>
          <div>
            <p className="font-semibold text-gray-900">Video Uploaded!</p>
            <p className="text-sm text-gray-600">"{newVideo.title}" is now processing</p>
          </div>
        </div>
      )

      setTimeout(() => {
        setUploadedVideos(prev => prev.map(video => ({ ...video, isNew: false })))
      }, 2000)
    }, 1500)
  }

  const handleDelete = (id, title) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete "${title}"?`)
    if (confirmDelete) {
      setUploadedVideos(prev => prev.filter(video => video.id !== id))
      toast.success('Video deleted successfully')
    }
  }

  const getThumbnailColor = (type) => {
    const colors = {
      ds: 'from-blue-500 to-cyan-500',
      tree: 'from-green-500 to-emerald-500',
      graph: 'from-purple-500 to-pink-500',
      db: 'from-orange-500 to-red-500',
      os: 'from-indigo-500 to-blue-500',
      dp: 'from-yellow-500 to-orange-500',
      new: 'from-gray-500 to-gray-700'
    }
    return colors[type] || 'from-blue-500 to-indigo-500'
  }

  const calculateTotalDuration = () => {
    const totalMinutes = uploadedVideos.reduce((sum, video) => {
      const [minutes, seconds] = video.duration.split(':').map(Number)
      return sum + minutes + (seconds / 60)
    }, 0)
    
    const hours = Math.floor(totalMinutes / 60)
    const minutes = Math.floor(totalMinutes % 60)
    return `${hours}h ${minutes}m`
  }

  const calculateTotalViews = () => {
    return uploadedVideos.reduce((sum, video) => sum + video.views, 0)
  }

  const filteredVideos = uploadedVideos.filter(video =>
    video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    video.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    video.topic.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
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
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  }

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 20
      }
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
      >
        <div className="flex items-center gap-3 mb-2">
          <motion.div 
            animate={{ 
              rotate: [0, 10, -10, 0],
              transition: { 
                duration: 2, 
                repeat: Infinity,
                repeatDelay: 3
              }
            }}
            className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center"
          >
            <VideoIcon className="text-white" size={24} />
          </motion.div>
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold text-gray-900"
            >
              Upload Videos
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-600"
            >
              Upload and manage lecture videos
            </motion.p>
          </div>
        </div>
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={20} />
            Filter
          </Button>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Form */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -5 }}
            className="cursor-pointer"
          >
            <Card className="border-2 border-transparent hover:border-blue-100 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">
                    Upload New Lecture Video
                  </h2>
                  <div className="flex items-center gap-2 text-blue-600">
                    <Sparkles size={20} />
                    <span className="text-sm">AI Enhanced</span>
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Video Title *
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Enter video title"
                        required
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      >
                        <option value="">Select Subject</option>
                        {subjects.map((subject, idx) => (
                          <option key={idx} value={subject}>{subject}</option>
                        ))}
                      </select>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Topic *
                      </label>
                      <select
                        name="topic"
                        value={formData.topic}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      >
                        <option value="">Select Topic</option>
                        {topics.map((topic, idx) => (
                          <option key={idx} value={topic}>{topic}</option>
                        ))}
                      </select>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Video File *
                      </label>
                      <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${formData.videoFile ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-blue-400'}`}>
                        <VideoIcon className="mx-auto mb-4" size={48} />
                        <p className="text-gray-600 mb-2">
                          {formData.videoFile ? (
                            <span className="font-medium text-green-600">{formData.videoFile.name}</span>
                          ) : (
                            'Drag & drop or click to upload'
                          )}
                        </p>
                        <input
                          type="file"
                          id="video-upload"
                          className="hidden"
                          accept="video/*"
                          onChange={handleFileChange}
                        />
                        <label htmlFor="video-upload">
                          <Button variant="outline" className="cursor-pointer">
                            <Upload className="mr-2" size={20} />
                            {formData.videoFile ? 'Change File' : 'Choose Video File'}
                          </Button>
                        </label>
                        <p className="text-sm text-gray-500 mt-2">Max file size: 2GB</p>
                      </div>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="input-field h-32"
                      placeholder="Enter video description..."
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex gap-3"
                  >
                    <Button 
                      type="submit" 
                      className="flex-1"
                      disabled={isUploading}
                    >
                      {isUploading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2" size={20} />
                          Upload Video
                        </>
                      )}
                    </Button>
                    <Button type="button" variant="outline">
                      Save as Draft
                    </Button>
                  </motion.div>
                </form>
              </CardBody>
            </Card>
          </motion.div>

          {/* Video Preview */}
          {formData.videoFile && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <Card className="mt-6">
                <CardHeader>
                  <h2 className="text-xl font-bold text-gray-900">Preview</h2>
                </CardHeader>
                <CardBody>
                  <div className="aspect-video bg-gradient-to-br from-gray-900 to-black rounded-xl flex items-center justify-center overflow-hidden">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Play className="text-white ml-1" size={32} />
                      </div>
                      <p className="text-white font-medium">{formData.videoFile.name}</p>
                      <p className="text-gray-400 text-sm mt-1">
                        {(formData.videoFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Upload Stats */}
        <div className="space-y-8">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="cursor-pointer"
          >
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-0">
              <CardBody>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600">Total Videos</p>
                      <p className="text-3xl font-bold text-gray-900">{uploadedVideos.length}</p>
                    </div>
                    <VideoIcon className="text-blue-600" size={32} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="p-4 bg-white/80 rounded-lg"
                    >
                      <p className="text-sm text-gray-600">Total Duration</p>
                      <p className="text-xl font-bold text-gray-900">{calculateTotalDuration()}</p>
                    </motion.div>
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="p-4 bg-white/80 rounded-lg"
                    >
                      <p className="text-sm text-gray-600">Total Views</p>
                      <p className="text-xl font-bold text-gray-900">{calculateTotalViews().toLocaleString()}</p>
                    </motion.div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="cursor-pointer"
          >
            <Card>
              <CardHeader>
                <h2 className="text-xl font-bold text-gray-900">Recent Uploads</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {uploadedVideos.slice(0, 3).map((video, index) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.15 }}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getThumbnailColor(video.thumbnail)} flex items-center justify-center`}>
                        <Play className="text-white" size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm line-clamp-1">{video.title}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Clock size={12} />
                          {video.duration}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Video Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Card className="border-2 border-transparent hover:border-blue-100 transition-colors duration-300">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-gray-900">Uploaded Videos</h2>
                <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-medium rounded-full">
                  {filteredVideos.length} videos
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar size={16} />
                <span>Sorted by: Most Recent</span>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            <AnimatePresence>
              {filteredVideos.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <VideoIcon className="text-gray-400" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">No Videos Found</h3>
                  <p className="text-gray-600">
                    {searchQuery ? 'Try a different search term' : 'Upload your first lecture video'}
                  </p>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVideos.map((video, index) => (
                    <motion.div
                      key={video.id}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -8, scale: 1.02 }}
                      onHoverStart={() => setHoveredVideo(video.id)}
                      onHoverEnd={() => setHoveredVideo(null)}
                      className={`relative overflow-hidden rounded-xl ${video.isNew ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}
                    >
                      <div className={`h-48 relative overflow-hidden bg-gradient-to-br ${getThumbnailColor(video.thumbnail)}`}>
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hoveredVideo === video.id ? 1 : 0 }}
                          className="absolute inset-0 bg-black/40 flex items-center justify-center"
                        >
                          <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                            <Play className="text-white ml-1" size={28} />
                          </button>
                        </motion.div>
                        <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/60 text-white text-xs rounded">
                          {video.duration}
                        </div>
                        {video.isNew && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-medium rounded-full"
                          >
                            NEW
                          </motion.div>
                        )}
                      </div>
                      <div className="p-4 bg-white">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 line-clamp-1 mb-1">{video.title}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
                                {video.subject}
                              </span>
                              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                                {video.topic}
                              </span>
                            </div>
                          </div>
                          <motion.button 
                            onClick={() => handleDelete(video.id, video.title)}
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </motion.button>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Eye size={14} />
                              {video.views} views
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {video.date}
                            </span>
                          </div>
                          <motion.button 
                            whileHover={{ scale: 1.1, x: 5 }}
                            onClick={() => toast.info('Edit feature coming soon!')}
                            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                          >
                            Edit
                            <Zap size={14} />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </CardBody>
        </Card>
      </motion.div>
    </div>
  )
}

export default UploadVideos