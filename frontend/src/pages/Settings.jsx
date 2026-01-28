import axios from 'axios'
import { useEffect, useState } from 'react'
import { useAuth } from '../AuthContext'

export default function Settings() {
  const [resume, setResume] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  const handleResumeUpload = async () => {
    if (!resume) {
      setMessage('Please select a resume file')
      return
    }

    setLoading(true)
    setMessage('')

    const formData = new FormData()
    formData.append('resume', resume)

    try {
      await axios.patch('http://127.0.0.1:8000/api/users/me/', formData, {
        headers: { Authorization: `Token ${token}` }
      })
      setMessage('Resume uploaded successfully!')
      setResume(null)
      // Optional: refresh user from /me/ to show updated resume link
    } catch (err) {
      setMessage('Failed to upload resume')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Settings</h1>
      </div>

      {/* Profile View Card */}
      <div style={{
        background: '#f9f9f9',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        marginBottom: '32px'
      }}>
        <h3 style={{ marginTop: 0, color: '#1a1a1a' }}>My Profile</h3>
        <div style={{ display: 'grid', gap: '16px' }}>
          <div>
            <strong>Username:</strong> {user?.username || 'Loading...'}
          </div>
          <div>
            <strong>Email:</strong> {user?.email || 'Not provided'}
          </div>
          {/* Add more fields if you have them in user object */}
          <div>
            <strong>Role:</strong> {user?.is_student ? 'Student' : (user?.is_admin ? 'Admin' : 'Unknown')}
          </div>
          <div>
            <strong>Resume:</strong>{' '}
            {user?.resume ? (
              <a
                href={`http://127.0.0.1:8000${user.resume}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1976d2', textDecoration: 'underline' }}
              >
                View/Download Resume
              </a>
            ) : (
              'No resume uploaded yet'
            )}
          </div>
        </div>
      </div>

      {/* Resume Upload Form */}
      <div style={{
        background: '#fff',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
      }}>
        <h3 style={{ marginTop: 0, color: '#1a1a1a' }}>Upload Resume</h3>
        <div style={{ display: 'grid', gap: '16px' }}>
          <input
            type="file"
            accept=".pdf"
            onChange={e => setResume(e.target.files[0])}
            disabled={loading}
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
          />
          <button
            onClick={handleResumeUpload}
            disabled={loading || !resume}
            style={{
              padding: '12px 24px',
              background: loading ? '#ccc' : '#1976d2',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: loading || !resume ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            {loading ? 'Uploading...' : 'Upload Resume'}
          </button>
          {message && (
            <p style={{
              padding: '12px',
              background: message.includes('success') ? '#e8f5e9' : '#ffebee',
              color: message.includes('success') ? '#2e7d32' : '#c62828',
              borderRadius: '8px'
            }}>
              {message}
            </p>
          )}
        </div>
      </div>
    </>
  )
}