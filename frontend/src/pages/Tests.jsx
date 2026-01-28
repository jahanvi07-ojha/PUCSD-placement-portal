import axios from 'axios'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../AuthContext'

export default function Tests() {
  const [tests, setTests] = useState([])
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/tests/')
      .then(res => setTests(res.data))
      .catch(() => setTests([]))
  }, [])

  const handleAddTest = async () => {
    if (!title.trim()) {
      setMessage('Title is required')
      return
    }

    const formData = new FormData()
    formData.append('title', title.trim())
    if (file) formData.append('file', file)

    try {
      await axios.post('http://127.0.0.1:8000/api/tests/', formData, {
        headers: { Authorization: `Token ${token}` }
      })
      setMessage('Test added successfully!')
      setTitle('')
      setFile(null)
      const res = await axios.get('http://127.0.0.1:8000/api/tests/')
      setTests(res.data)
    } catch (err) {
      setMessage('Failed to add test')
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Tests</h1>
      </div>

      {/* Admin: Add Test Form */}
      {user?.is_admin && (
        <div style={{
          background: '#f9f9f9',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          marginBottom: '32px'
        }}>
          <h3 style={{ marginTop: 0, color: '#1a1a1a' }}>Add New Test</h3>
          <div style={{ display: 'grid', gap: '16px' }}>
            <input
              placeholder="Test Title *"
              value={title}
              onChange={e => setTitle(e.target.value)}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <input
              type="file"
              onChange={e => setFile(e.target.files[0])}
              style={{ padding: '12px' }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              onClick={handleAddTest}
              style={{
                padding: '12px 24px',
                background: '#1976d2',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              Add Test
            </motion.button>
            {message && (
              <p style={{ color: message.includes('success') ? '#2e7d32' : '#d32f2f' }}>
                {message}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Tests List with Stagger Animation */}
      <div className="placed-grid">
        {tests.length === 0 ? (
          <p>No tests available</p>
        ) : (
          tests.map((test, index) => (
            <motion.div
              key={test.id}
              className="student-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <h3>{test.title}</h3>
              {test.file && <a href={test.file} target="_blank" rel="noopener noreferrer">Download</a>}
              <p><small>{test.created_at}</small></p>
            </motion.div>
          ))
        )}
      </div>
    </>
  )
}