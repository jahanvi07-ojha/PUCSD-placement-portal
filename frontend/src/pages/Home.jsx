import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import Chatbot from '../components/Chatbot'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function Home() {
  const students = [
    { id: 'CS001', name: 'Aarav Sharma', course: 'M.Sc. CS', company: 'Google', date: '2025-05-15', status: 'Placed', photo: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { id: 'CS002', name: 'Vihaan Patel', course: 'M.Sc. CS', company: 'Microsoft', date: '2025-05-10', status: 'Placed', photo: 'https://randomuser.me/api/portraits/men/2.jpg' },
    { id: 'CS003', name: 'Saanvi Mehta', course: 'M.Sc. CS', company: 'Amazon', date: '2025-04-25', status: 'Placed', photo: 'https://randomuser.me/api/portraits/women/3.jpg' },
    { id: 'CS004', name: 'Isha Gupta', course: 'M.Sc. CS', company: 'Infosys', date: '2025-04-20', status: 'Pending', photo: 'https://randomuser.me/api/portraits/women/4.jpg' },
    { id: 'CS005', name: 'Rohan Desai', course: 'M.Sc. CS', company: 'TCS', date: '2025-04-15', status: 'Placed', photo: 'https://randomuser.me/api/portraits/men/5.jpg' },
    { id: 'CS006', name: 'Ananya Reddy', course: 'M.Sc. CS', company: 'Wipro', date: '2025-04-10', status: 'Placed', photo: 'https://randomuser.me/api/portraits/women/6.jpg' },
    { id: 'CS007', name: 'Diya Nair', course: 'M.Sc. CS', company: 'Accenture', date: '2025-04-05', status: 'Not Placed', photo: 'https://randomuser.me/api/portraits/women/7.jpg' },
    { id: 'CS008', name: 'Krishna Iyer', course: 'M.Sc. CS', company: 'Cognizant', date: '2025-04-01', status: 'Placed', photo: 'https://randomuser.me/api/portraits/men/8.jpg' },
    { id: 'CS009', name: 'Myra Joshi', course: 'M.Sc. CS', company: 'Capgemini', date: '2025-03-25', status: 'Pending', photo: 'https://randomuser.me/api/portraits/women/9.jpg' },
    { id: 'CS010', name: 'Arjun Singh', course: 'M.Sc. CS', company: 'Deloitte', date: '2025-03-20', status: 'Placed', photo: 'https://randomuser.me/api/portraits/men/10.jpg' },
  ]

  const graphData = {
    labels: ['2021', '2022', '2023', '2024', '2025'],
    datasets: [
      {
        label: 'Placement %',
        data: [70, 75, 80, 85, 90],
        backgroundColor: '#001f3f',
      },
    ],
  }

  const graphOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Placement Percentage Over Years' },
    },
  }

  return (
    <>
      <div className="page-header">
        <h1>Placement Dashboard</h1>
      </div>

      <table className="placement-table">
        <thead>
          <tr>
            <th>Photo</th>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Course</th>
            <th>Company</th>
            <th>Placement Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td><img src={student.photo} alt="Photo" style={{width: '40px', height: '40px', borderRadius: '50%'}} /></td>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.company}</td>
              <td>{student.date}</td>
              <td><span className={`status-badge status-${student.status.toLowerCase()}`}>{student.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="graph-section">
        <h2>Student Placement Percentage</h2>
        <Bar data={graphData} options={graphOptions} />
        <Chatbot />
      </div>
    </>
  )
}
