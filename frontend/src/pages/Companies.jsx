import axios from 'axios'
import { useEffect, useState } from 'react'
import { useAuth } from '../AuthContext'

export default function Companies() {
  const [companies, setCompanies] = useState([])
  const [applied, setApplied] = useState([])
  const [showForm, setShowForm] = useState(null) // for student apply
  const [college, setCollege] = useState('')
  const [education, setEducation] = useState('')
  const [resume, setResume] = useState(null)
  const [message, setMessage] = useState('')

  // Admin add company states
  const [addName, setAddName] = useState('')
  const [addJobDescription, setAddJobDescription] = useState('')
  const [addSalary, setAddSalary] = useState('')
  const [addVisitDate, setAddVisitDate] = useState('')
  const [addMessage, setAddMessage] = useState('')

  const { user } = useAuth()
  const token = localStorage.getItem('token')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/companies/')
      .then(res => setCompanies(res.data))
      .catch(() => setCompanies([]))

    if (token) {
      axios.get('http://127.0.0.1:8000/api/applications/', {
        headers: { Authorization: `Token ${token}` }
      }).then(res => setApplied(res.data.map(a => a.company)))
        .catch(() => setApplied([]))
    }
  }, [token])

  // Student Apply
  const handleApply = (companyId) => {
    setShowForm(companyId)
    setCollege('')
    setEducation('')
    setResume(null)
    setMessage('')
  }

  const submitApplication = async () => {
    if (!college.trim() || !education.trim() || !resume) {
      setMessage('Please fill all required fields')
      return
    }

    const formData = new FormData()
    formData.append('company', showForm)
    formData.append('college', college.trim())
    formData.append('education', education.trim())
    formData.append('resume', resume)

    try {
      await axios.post('http://127.0.0.1:8000/api/applications/', formData, {
        headers: { Authorization: `Token ${token}` }
      })
      setApplied([...applied, showForm])
      setMessage('Applied successfully!')
      setShowForm(null)
    } catch (err) {
      setMessage('Failed to apply - check if you are logged in as student')
    }
  }

  const isApplied = (id) => applied.includes(id)

  // Admin Add Company
  const handleAddCompany = async () => {
    if (!addName.trim()) {
      setAddMessage('Company name is required')
      return
    }

    try {
      await axios.post('http://127.0.0.1:8000/api/companies/', {
        name: addName.trim(),
        job_description: addJobDescription.trim(),
        salary_offered: addSalary.trim(),
        visit_date: addVisitDate.trim() || null
      }, {
        headers: { Authorization: `Token ${token}` }
      })
      setAddMessage('Company added successfully!')
      setAddName('')
      setAddJobDescription('')
      setAddSalary('')
      setAddVisitDate('')
      // Refresh companies list
      const res = await axios.get('http://127.0.0.1:8000/api/companies/')
      setCompanies(res.data)
    } catch (err) {
      console.log('Add company error:', err.response?.data || err)
      setAddMessage('Failed to add company - make sure you are logged in as admin')
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Companies</h1>
      </div>

      {/* Admin: Add Company Form */}
      {user?.is_admin && (
        <div style={{
          background: '#f9f9f9',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          marginBottom: '32px'
        }}>
          <h3 style={{ marginTop: 0, color: '#1a1a1a' }}>Add New Company</h3>
          <div style={{ display: 'grid', gap: '16px' }}>
            <input
              placeholder="Company Name *"
              value={addName}
              onChange={e => setAddName(e.target.value)}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <textarea
              placeholder="Job Description"
              value={addJobDescription}
              onChange={e => setAddJobDescription(e.target.value)}
              rows={4}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <input
              placeholder="Salary Offered"
              value={addSalary}
              onChange={e => setAddSalary(e.target.value)}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <input
              type="date"
              value={addVisitDate}
              onChange={e => setAddVisitDate(e.target.value)}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <button
              onClick={handleAddCompany}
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
              Add Company
            </button>
            {addMessage && (
              <p style={{ color: addMessage.includes('success') ? '#2e7d32' : '#d32f2f' }}>
                {addMessage}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Companies List */}
      <div className="placed-grid">
        {companies.length === 0 ? (
          <p>No companies available</p>
        ) : (
          companies.map(company => (
            <div className="student-card" key={company.id}>
              <h3>{company.name}</h3>
              <p>{company.job_description || 'No description'}</p>
              <p><strong>Salary:</strong> {company.salary_offered || 'N/A'}</p>
              <p><strong>Visit Date:</strong> {company.visit_date || 'N/A'}</p>
              {user?.is_student && (
                <button 
                  onClick={() => handleApply(company.id)}
                  disabled={isApplied(company.id)}
                  style={{background: isApplied(company.id) ? 'green' : '#ff5722'}}
                >
                  {isApplied(company.id) ? 'Applied ✓' : 'Apply Now'}
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Student Apply Modal */}
      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '20px',
            width: '500px'
          }}>
            <h2>Apply for {companies.find(c => c.id === showForm)?.name}</h2>
            <p><strong>Student:</strong> {user?.username}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <div>
              <label>College</label>
              <input type="text" value={college} onChange={e => setCollege(e.target.value)} placeholder="Your college" />
            </div>
            <div>
              <label>Education</label>
              <input type="text" value={education} onChange={e => setEducation(e.target.value)} placeholder="e.g. B.Tech CSE" />
            </div>
            <div>
              <label>Upload Resume (PDF)</label>
              <input type="file" accept=".pdf" onChange={e => setResume(e.target.files[0])} />
            </div>
            {message && <p>{message}</p>}
            <button onClick={submitApplication}>Submit Application</button>
            <button onClick={() => setShowForm(null)} style={{marginLeft: '10px'}}>Cancel</button>
          </div>
        </div>
      )}
    </>
  )
}