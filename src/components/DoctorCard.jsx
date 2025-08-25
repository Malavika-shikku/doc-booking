import React from 'react'
import { Link } from 'react-router-dom'
export default function DoctorCard({ doc }){
  return (
    <div className="card card-hover h-100">
      <img src={doc.image} className="rounded-circle shadow mb-2"
        style={{
          width: "140px",
          height: "140px",
          objectFit: "cover",
          border: "3px solid #f0f0f0"
        }} alt={doc.name} />
      <div className="card-body">
        <h5 className="card-title mb-1">{doc.name}</h5>
        <div className="text-muted mb-2">{doc.department}</div>
        <Link className="btn btn-sm btn-brand" to={`/booking?doctorId=${doc.id}`}>Book Now</Link>
      </div>
    </div>
  )
}
