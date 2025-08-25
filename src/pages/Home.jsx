import React from 'react'
import HeroCarousel from '../components/HeroCarousel.jsx'
import TestimonialsCarousel from '../components/TestimonialsCarousel.jsx'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <HeroCarousel />
      <div className="my-4 text-center">
        <h2>Welcome to MedCare</h2>
        <p className="text-muted">Comprehensive healthcare with compassion and cutting-edge tech.</p>
        <Link className="btn btn-brand" to="/booking">Book an Appointment</Link>
      </div>

      <div className="container my-5">
      {/* Heading */}
      <h2 className="text-center mb-4">About Us</h2>
      <p className="text-center mb-5">
        At <strong>MedCare</strong>, we are committed to providing compassionate care, 
        modern facilities, and expert doctors for your health and well-being.
      </p>

      {/* About images */}
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <img
            src="/images/hospital1.jpg"
            alt="Hospital building"
            className="img-fluid rounded-3 shadow"
          />
          <h5 className="mt-3">State-of-the-art Facilities</h5>
          <p className="text-muted">
            Modern medical technology to ensure accurate diagnosis and treatment.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src="https://www.praktischarzt.de/wp-content/uploads/2023/03/Becoming-a-medical-doctor-or-physician-in-Germany.jpg"
            alt="Our Doctors"
            className="img-fluid  rounded-3 shadow"
           
          />
          <h5 className="mt-3">Experienced Doctors</h5>
          <p className="text-muted">
            A team of highly qualified doctors dedicated to your care.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src="/images/hospital3.jpg"
            alt="Patient Care"
            className="img-fluid rounded-3 shadow"
          />
          <h5 className="mt-3">Compassionate Care</h5>
          <p className="text-muted">
            We focus on patient comfort and care every step of the way.
          </p>
        </div>
      </div>
    </div>
      
      <TestimonialsCarousel />
    </div>
  )
}
