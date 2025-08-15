import React from 'react'
import { useParams } from 'react-router-dom'

const JobDetails = () => {
  const { id } = useParams()
  return (
    <div>
      <h1>Job Details for Job ID: {id}</h1>
      <p>Here you can show more information about this job.</p>
    </div>
  )
}

export default JobDetails
