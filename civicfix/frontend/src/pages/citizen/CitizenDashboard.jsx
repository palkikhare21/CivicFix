
import { useEffect, useState } from 'react'
import apiRequest from '../../services/api'

const CitizenDashboard = () => {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const data = await apiRequest('/complaints/')
        setComplaints(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchComplaints()
  }, [])

  const pending = complaints.filter(
    item => item.status === 'PENDING'
  ).length

  const inProgress = complaints.filter(
    item => item.status === 'IN_PROGRESS'
  ).length

  const resolved = complaints.filter(
    item => item.status === 'RESOLVED'
  ).length

  if (loading) return <p>Loading complaints...</p>

  return (
    <div className="citizen-dashboard">
      <h1>My Dashboard</h1>
      <p>Welcome to your CivicFix dashboard!</p>

      {error && <p>{error}</p>}

      <div className="dashboard-stats">
        <div>
          <h3>Total Complaints</h3>
          <h2>{complaints.length}</h2>
        </div>

        <div>
          <h3>Pending</h3>
          <h2>{pending}</h2>
        </div>

        <div>
          <h3>In Progress</h3>
          <h2>{inProgress}</h2>
        </div>

        <div>
          <h3>Resolved</h3>
          <h2>{resolved}</h2>
        </div>
      </div>

      <h2>My Complaints</h2>

      {complaints.length === 0 ? (
        <p>You haven't submitted any complaints yet.</p>
      ) : (
        complaints.map(complaint => (
          <div key={complaint.id}>
            <h3>{complaint.title}</h3>
            <p>{complaint.description}</p>
            <p>Category: {complaint.category}</p>
            <p>Status: {complaint.status}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default CitizenDashboard
