// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Companies from './pages/Companies'
import Students from './pages/Students'
import Tests from './pages/Tests'
import Materials from './pages/Materials'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  const { user, loading } = useAuth()

  if (loading) return <div>Loading...</div>

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh' }}>
      {user && <Sidebar />}

      <main className="main-content" style={{ flex: 1, padding: '20px' }}>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" replace />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" replace />} />

          {/* Protected routes */}
          <Route path="/" element={user ? <Home /> : <Navigate to="/login" replace />} />
          <Route path="/companies" element={user ? <Companies /> : <Navigate to="/login" replace />} />
          <Route path="/students" element={user?.is_admin ? <Students /> : <Navigate to="/" replace />} />
          <Route path="/tests" element={user ? <Tests /> : <Navigate to="/login" replace />} />
          <Route path="/materials" element={user ? <Materials /> : <Navigate to="/login" replace />} />
          <Route path="/notifications" element={user ? <Notifications /> : <Navigate to="/login" replace />} />
          <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" replace />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
