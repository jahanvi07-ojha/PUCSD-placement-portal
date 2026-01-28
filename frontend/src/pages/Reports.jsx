// frontend/src/pages/Reports.jsx
import axios from 'axios'
import { useEffect, useState } from 'react'

export default function Reports() {
  const [reports, setReports] = useState([])

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/reports/')
      .then(res => setReports(res.data))
      .catch(err => console.error('Error fetching reports', err))
  }, [])

  return (
    <>
      <div className="page-header">
        <h1>Reports</h1>
      </div>
      {reports.length === 0 ? (
        <p>No reports found</p>
      ) : (
        <table className="placement-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(report => (
              <tr key={report.id}>
                <td>{report.title}</td>
                <td>{report.created_at}</td>
                <td><a href={report.file} target="_blank">Download</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}