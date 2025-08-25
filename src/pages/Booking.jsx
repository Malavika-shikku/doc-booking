import React from 'react'
import { useSearchParams } from 'react-router-dom'
import BookingStepper from '../components/BookingStepper.jsx'
export default function Booking(){
  const [params] = useSearchParams()
  const doctorId = params.get('doctorId')
  return (<div><h3 className="mb-3">Book Appointment</h3><BookingStepper presetDoctorId={doctorId}/></div>)
}
