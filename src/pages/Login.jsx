import React, { useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { saveUser } from '../utils/auth'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function Login(){
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const submit = async (e)=>{
    e.preventDefault()
    const r = await axios.get('http://localhost:3000/users', { params: { mobile, password } })
    if(r.data.length===0) return Swal.fire('Error','Invalid mobile or password','error')
    saveUser(r.data[0])
    Swal.fire('Welcome', 'Login successful', 'success')
    navigate('/')
  }
  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="bg-white p-3 rounded shadow-sm">
          <h3 className="mb-3">Login</h3>
          <form onSubmit={submit}>
            <input className="form-control mb-2" placeholder="Mobile" value={mobile} onChange={e=>setMobile(e.target.value)} required/>
            <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
            <button className="btn btn-primary w-100">Login</button>
            <div>
              <p>Not Regitered ?<Link className="btn btn-sm btn-light" to="/register">Register</Link></p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
