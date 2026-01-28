import axios from 'axios'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../AuthContext'

export default function Students() {
  const [students, setStudents] = useState([])
  const { user } = useAuth()
  const token = localStorage.getItem('token')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/users/', {
      headers: token ? { Authorization: `Token ${token}` } : {}
    })
      .then(res => setStudents(res.data.filter(u => u.is_student)))
      .catch(() => setStudents([]))
  }, [token])

  return (
    <>
      <div className="page-header">
        <h1>Students</h1>
      </div>

      <div className="placed-grid">
        {students.length === 0 ? (
          <p>No students found</p>
        ) : (
          students.map((student, index) => (
            <motion.div
              key={student.id}
              className="student-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <h3>{student.username}</h3>
              <p><strong>Email:</strong> {student.email || 'N/A'}</p>
              {student.resume && (
                <a
                  href={`http://127.0.0.1:8000${student.resume}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#1976d2', fontWeight: 'bold' }}
                >
                  View Resume
                </a>
              )}
            </motion.div>
          ))
        )}
      </div>
    </>
  )
}