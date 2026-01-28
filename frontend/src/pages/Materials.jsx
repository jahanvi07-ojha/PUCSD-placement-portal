import axios from 'axios'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../AuthContext'

export default function Materials() {
  const [materials, setMaterials] = useState([])
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/materials/')
      .then(res => setMaterials(res.data))
      .catch(() => setMaterials([]))
  }, [])

  const handleAddMaterial = async () => {
    if (!title.trim()) {
      setMessage('Title is required')
      return
    }

    const formData = new FormData()
    formData.append('title', title.trim())
    if (file) formData.append('file', file)

    try {
      await axios.post('http://127.0.0.1:8000/api/materials/', formData, {
        headers: { Authorization: `Token ${token}` }
      })
      setMessage('Material added successfully!')
      setTitle('')
      setFile(null)
      const res = await axios.get('http://127.0.0.1:8000/api/materials/')
      setMaterials(res.data)
    } catch (err) {
      setMessage('Failed to add material')
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Materials</h1>
      </div>

      {/* Admin: Add Material Form */}
      {user?.is_admin && (
        <div style={{
          background: '#f9f9f9',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          marginBottom: '32px'
        }}>
          <h3 style={{ marginTop: 0, color: '#1a1a1a' }}>Add New Material</h3>
          <div style={{ display: 'grid', gap: '16px' }}>
            <input
              placeholder="Material Title *"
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
              onClick={handleAddMaterial}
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
              Add Material
            </motion.button>
            {message && (
              <p style={{ color: message.includes('success') ? '#2e7d32' : '#d32f2f' }}>
                {message}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Materials List with Stagger Animation */}
      <div className="placed-grid">
        {materials.length === 0 ? (
          <p>No materials available</p>
        ) : (
          materials.map((material, index) => (
            <motion.div
              key={material.id}
              className="student-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <h3>{material.title}</h3>
              {material.file && <a href={material.file} target="_blank" rel="noopener noreferrer">Download</a>}
              <p><small>{material.created_at}</small></p>
            </motion.div>
          ))
        )}
      </div>
    </>
  )
}