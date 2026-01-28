import { Link } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import { useState, useEffect } from 'react'

export default function Sidebar() {
  const { user, logout } = useAuth()

  // Dark mode state - load from localStorage or system preference
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  const toggleTheme = () => {
    setIsDark(prev => !prev)
  }

  if (!user) return null

  return (
    <div className="sidebar bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 w-64 fixed left-0 top-0 h-screen flex flex-col transition-colors duration-300">
      {/* Fixed Logo/Header - doesn't scroll */}
      <div className="sidebar-logo p-6 text-xl font-bold border-b border-gray-200 dark:border-gray-700 shrink-0">
        PUCSD Placement Cell
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
        <ul className="sidebar-menu p-4 space-y-2">
          <li>
            <Link to="/" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">
              Dashboard
            </Link>
          </li>

          {user.is_admin && (
            <>
              <li><Link to="/students" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Students</Link></li>
              <li><Link to="/companies" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Companies</Link></li>
              <li><Link to="/tests" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Tests</Link></li>
              <li><Link to="/materials" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Materials</Link></li>
              <li><Link to="/notifications" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Notifications</Link></li>
              <li><Link to="/reports" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Reports</Link></li>
            </>
          )}

          {user.is_student && !user.is_admin && (
            <>
              <li><Link to="/companies" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Companies</Link></li>
              <li><Link to="/tests" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Tests</Link></li>
              <li><Link to="/materials" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Materials</Link></li>
              <li><Link to="/notifications" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">Notifications</Link></li>
            </>
          )}

          <li>
            <Link to="/settings" className="block p-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors">
              Settings
            </Link>
          </li>
        </ul>
      </div>

      {/* Fixed Bottom Section - Professional Buttons */}
      <div className="sidebar-bottom shrink-0 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-5 space-y-4">
        {/* Logout Button - Top, Professional & Prominent */}
        <button
          onClick={(e) => {
            e.preventDefault()
            logout()
          }}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 dark:from-red-900/50 dark:to-red-900/70 dark:hover:from-red-900/70 dark:hover:to-red-900/90 text-red-700 dark:text-red-300 rounded-xl transition-all duration-300 font-semibold shadow-md hover:shadow-lg active:scale-98 border border-red-200 dark:border-red-800/60"
        >
          <span className="text-lg">←</span>
          <span>Logout</span>
        </button>

        {/* Dark/Light Mode Toggle - Bottom, Cool & Premium */}
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 dark:from-indigo-700 dark:to-indigo-800 dark:hover:from-indigo-600 dark:hover:to-indigo-700 text-gray-800 dark:text-gray-100 rounded-xl transition-all duration-300 font-semibold shadow-md hover:shadow-lg active:scale-98 border border-indigo-200 dark:border-indigo-700/50"
        >
          <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
          <span className="text-2xl transform transition-transform duration-300" style={{ transform: isDark ? 'rotate(0deg)' : 'rotate(180deg)' }}>
            {isDark ? '☀️' : '🌙'}
          </span>
        </button>
      </div>
    </div>
  )
}