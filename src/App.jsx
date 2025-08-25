import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Doctors from './pages/Doctors.jsx'
import Booking from './pages/Booking.jsx'
import History from './pages/History.jsx'

import Contact from './pages/Contact.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

export default function App(){
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="container my-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/doctors" element={<Doctors/>} />
          <Route path="/booking" element={<Booking/>} />
          <Route path="/history" element={<History/>} />
          
          <Route path="/contact" element={<Contact/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
