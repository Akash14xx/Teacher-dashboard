import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Upload, 
  Brain, 
  Video, 
  FileQuestion,
  LogOut
} from 'lucide-react'

const Sidebar = ({ onLogout }) => {
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/upload-syllabus', label: 'Upload Syllabus', icon: <Upload size={20} /> },
    { path: '/ai-lecture-plan', label: 'AI Lecture Plan', icon: <Brain size={20} /> },
    { path: '/upload-videos', label: 'Upload Videos', icon: <Video size={20} /> },
    { path: '/important-questions', label: 'Important Questions', icon: <FileQuestion size={20} /> },
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <Brain className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Learn Pro
            </h1>
            <p className="text-sm text-gray-500">Teacher Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? 'active' : ''}`
              }
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
            TJ
          </div>
          <div className="flex-1">
            <p className="font-medium">Teacher John</p>
            <p className="text-sm text-gray-500">Professor</p>
          </div>
        </div>
        
        <button
          onClick={onLogout}
          className="sidebar-item w-full text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar