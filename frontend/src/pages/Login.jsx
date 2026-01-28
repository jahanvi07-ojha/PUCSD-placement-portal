import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'  // Add this

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()
  const { loadUser } = useAuth()  // Add this

  const handleLogin = async () => {
    setError('')
    setSuccess('')
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/users/login/', {
        username,
        password
      })
      localStorage.setItem('token', res.data.token)
      await loadUser()  // Load user immediately
      setSuccess('Login successful!')
      setTimeout(() => navigate('/'), 1000)
    } catch (err) {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h1>Login</h1>
        {error && <p style={{color: 'red'}}>{error}</p>}
        {success && <p style={{color: 'green'}}>{success}</p>}
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
        <p>No account? <a href="/register">Register</a></p>
      </div>
    </div>
  )
}