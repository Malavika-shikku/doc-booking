import React, { useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { saveUser } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [form, setForm] = useState({ name:'', mobile:'', password:'' })
  const navigate = useNavigate()
  const submit = async (e)=>{
    e.preventDefault()
    if(!form.name||!form.mobile||!form.password) return Swal.fire('Error','Fill all fields','error')
    const exist = await axios.get('http://localhost:3000/users', { params: { mobile: form.mobile } })
    if(exist.data.length) { Swal.fire('Info','Mobile already registered. Please login.','info'); return navigate('/login') }
    const created = await axios.post('http://localhost:3000/users', form)
    saveUser(created.data)
    Swal.fire('Registered','Welcome '+form.name,'success')
    navigate('/')
  }
  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="bg-white p-3 rounded shadow-sm">
          <h3 className="mb-3">Register</h3>
          <form onSubmit={submit}>
            <input className="form-control mb-2" placeholder="Full Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
            <input className="form-control mb-2" placeholder="Mobile" value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} required/>
            <input type="password" className="form-control mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
            <button className="btn btn-primary w-100">Create Account</button>
          </form>
        </div>
      </div>
    </div>
  )
}
