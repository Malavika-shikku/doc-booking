import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { getUser, clearUser } from '../utils/auth'
import { useState } from 'react'
import { useEffect } from 'react'
export default function Header(){



  const user = getUser()
  const navigate = useNavigate()
  const doLogout = async ()=>{
    const res = await Swal.fire({title:'Logout?', text:'You will be logged out', icon:'question', showCancelButton:true, confirmButtonText:'Logout'})
    if(res.isConfirmed){ clearUser(); navigate('/login') }
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div className="container">
        <Link className="navbar-brand" to="/">MedCare</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"><span className="navbar-toggler-icon"></span></button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/doctors">Doctors</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/booking">Book</Link></li>
          
             <li className="nav-item"><Link className="nav-link" to="/history">History</Link></li>
           

           
           
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
          </ul>
          <div className="d-flex align-items-center gap-2">
            {user ? (<><span className="text-white-50">Hi, {user.name}</span><button className="btn btn-sm btn-light" onClick={doLogout}>Logout</button></>) : (<><Link className="btn btn-sm btn-outline-light" to="/login">Login</Link><Link className="btn btn-sm btn-light" to="/register">Register</Link></>)}
          </div>
        </div>
      </div>
    </nav>
  )
}
