import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { getUser } from '../utils/auth'

export default function History(){
  const [rows, setRows] = useState([])
  const load = async ()=>{
    const u = getUser()
    if(!u) return setRows([])
    const r = await axios.get(`http://localhost:3000/bookings?userId=${u.id}&_sort=date,token`)
    setRows(r.data)
  }
  useEffect(()=>{ load() },[])

  const remove = (id)=>{
    Swal.fire({ title:'Delete booking?', icon:'warning', showCancelButton:true, confirmButtonText:'Delete' })
      .then(async res=>{ if(res.isConfirmed){ await axios.delete('http://localhost:5000/bookings/'+id); load(); Swal.fire('Deleted','','success') } })
  }
  return (
    <div>
      <h3 className="mb-3">My Bookings</h3>
      {rows.length===0 ? <p className="text-muted">No bookings yet.</p> : (
        <div className="table-responsive">
          <table className="table table-bordered bg-white">
            <thead className="table-light"><tr><th>#</th><th>Token</th><th>Doctor</th><th>Dept</th><th>Problem</th><th>Date</th><th>Time</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map((r,i)=>(
                <tr key={r.id}>
                  <td>{i+1}</td>
                  <td><span className="badge bg-success">{r.token}</span></td>
                  <td>{r.doctorName}</td>
                  <td>{r.department}</td>
                  <td>{r.problem}</td>
                  <td>{r.date}</td>
                  <td>{r.time}</td>
                  <td><button className="btn btn-sm btn-danger" onClick={()=>remove(r.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
