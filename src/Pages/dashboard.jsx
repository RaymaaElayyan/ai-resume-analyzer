import React from 'react'
import JobCard from '../components/JobCard'

const jobs = [
  { id: 1, title: 'Frontend Developer', company: 'TechCorp', location: 'Berlin' },
  { id: 2, title: 'Backend Engineer', company: 'AI Solutions', location: 'Remote' },
]

const Dashboard = () => {
  return (
    <div>
      <h1>Job Listings</h1>
      {jobs.map(job => (
        <JobCard key={job.id} {...job} />
      ))}
    </div>
  )
}

export default Dashboard
