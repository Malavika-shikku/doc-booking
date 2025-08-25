import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-dark text-white mt-auto navbar-custom">
      <div className="container py-4">
        <div className="row footer-links">
          <div className="col-md-4"><h5>MedCare</h5><p className="text-white-50">Compassionate care, modern facilities.</p></div>
          <div className="col-md-4"><h6>Contact</h6><p className="text-white-50 mb-1">+91 98765 43210</p><p className="text-white-50 mb-1">care@medcare.example</p><p className="text-white-50">Kochi, Kerala</p></div>
          <div className="col-md-4"><h6>Quick Links</h6><ul className="list-unstyled text-white-50"><li><a href="/doctors" className=''>Doctors</a></li><li><a href="/booking">Book Appointment</a></li><li><a href="/history">History</a></li></ul></div>
        </div>
        <div className="text-center text-white-50 pt-3">© {new Date().getFullYear()} MedCare</div>
      </div>
    </footer>
  )
}
