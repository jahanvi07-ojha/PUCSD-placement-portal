// frontend/src/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = async () => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/users/me/', {
          headers: { Authorization: `Token ${token}` }
        })
        setUser(res.data)
      } catch (err) {
        localStorage.removeItem('token')
        setUser(null)
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    loadUser()
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    window.location.href = '/login'
  }

  return (
    <AuthContext.Provider value={{ user, setUser, loadUser, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)