import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DoctorCard from '../components/DoctorCard.jsx'

export default function Doctors(){
  const [depts, setDepts] = useState([])
  const [docs, setDocs] = useState([])
  const [dept, setDept] = useState('all')
  useEffect(()=>{
    axios.get('http://localhost:3000/departments').then(r=>setDepts(r.data))
    axios.get('http://localhost:3000/doctors').then(r=>setDocs(r.data))
  },[])
  const filtered = dept==='all' ? docs : docs.filter(d=> String(d.departmentId)===String(dept))
  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3>Our Doctors</h3>
        <select className="form-select w-auto" value={dept} onChange={e=>setDept(e.target.value)}>
          <option value="all">All Departments</option>
          {depts.map(d=>(<option key={d.id} value={d.id}>{d.name}</option>))}
        </select>
      </div>
      <div className="row g-3">
        {filtered.map(doc=>(<div key={doc.id} className="col-12 col-sm-6 col-lg-4"><DoctorCard doc={doc}/></div>))}
      </div>
    </div>
  )
}
