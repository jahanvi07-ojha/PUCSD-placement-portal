import axios from 'axios'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../AuthContext'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [message, setMessage] = useState('')
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/notifications/')
      .then(res => setNotifications(res.data))
      .catch(() => setNotifications([]))
  }, [])

  const handleAddNotification = async () => {
    if (!title.trim() || !content.trim()) {
      setMessage('Title and Content are required')
      return
    }

    try {
      await axios.post('http://127.0.0.1:8000/api/notifications/', {
        title: title.trim(),
        content: content.trim()
      }, {
        headers: { Authorization: `Token ${token}` }
      })
      setMessage('Notification added successfully!')
      setTitle('')
      setContent('')
      const res = await axios.get('http://127.0.0.1:8000/api/notifications/')
      setNotifications(res.data)
    } catch (err) {
      setMessage('Failed to add notification')
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Notifications</h1>
      </div>

      {/* Admin: Add Notification Form */}
      {user?.is_admin && (
        <div style={{
          background: '#f9f9f9',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          marginBottom: '32px'
        }}>
          <h3 style={{ marginTop: 0, color: '#1a1a1a' }}>Add New Notification</h3>
          <div style={{ display: 'grid', gap: '16px' }}>
            <input
              placeholder="Title *"
              value={title}
              onChange={e => setTitle(e.target.value)}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <textarea
              placeholder="Content *"
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={4}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              onClick={handleAddNotification}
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
              Add Notification
            </motion.button>
            {message && (
              <p style={{ color: message.includes('success') ? '#2e7d32' : '#d32f2f' }}>
                {message}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Notifications List with Stagger Animation */}
      <div className="placed-grid">
        {notifications.length === 0 ? (
          <p>No notifications</p>
        ) : (
          notifications.map((notif, index) => (
            <motion.div
              key={notif.id}
              className="student-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <h3>{notif.title}</h3>
              <p>{notif.content}</p>
              <p><small>{notif.created_at}</small></p>
            </motion.div>
          ))
        )}
      </div>
    </>
  )
}