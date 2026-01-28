import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'  // Add this

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()
  const { loadUser } = useAuth()  // Add this

  const handleRegister = async () => {
    setError('')
    setSuccess('')
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/users/register/', {
        username,
        email,
        password
      })
      localStorage.setItem('token', res.data.token)
      await loadUser()  // Load user immediately
      setSuccess('Registration successful!')
      setTimeout(() => navigate('/'), 1000)
    } catch (err) {
      setError('Registration failed (username/email may be taken)')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h1>Register</h1>
        {error && <p style={{color: 'red'}}>{error}</p>}
        {success && <p style={{color: 'green'}}>{success}</p>}
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={handleRegister}>Register</button>
        <p>Have account? <a href="/login">Login</a></p>
      </div>
    </div>
  )
}