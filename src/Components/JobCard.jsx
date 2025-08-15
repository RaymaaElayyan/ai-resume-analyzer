import React from 'react'
import { Link } from 'react-router-dom'

const JobCard = ({ id, title, company, location }) => {
  return (
    <div className="job-card">
      <h3>{title}</h3>
      <p>{company} - {location}</p>
      <Link to={`/job/${id}`}>View Details</Link>
    </div>
  )
}

export default JobCard
