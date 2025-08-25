import React from 'react'
export default function HeroCarousel(){
  const id='heroCarousel'
  return (
    <div id={id} className="carousel slide carousel-fade position-relative" data-bs-ride="carousel" data-bs-interval="5000">
      <div className="carousel-inner">
        <div className="carousel-item active"><img src="/images/hospital1.jpg" className="d-block w-100" alt="Hospital1"/><div className="carousel-caption"><h5>Welcome to Our Hospital</h5><p>Quality care you can trust.</p></div></div>
        <div className="carousel-item"><img src="https://wallpaperaccess.com/full/958470.jpg" className="d-block w-100" alt="Hospital2"/><div className="carousel-caption"><h5>Expert Doctors</h5><p>Experienced specialists across departments.</p></div></div>
        <div className="carousel-item"><img src="http://media.beam.usnews.com/8d/54/b93256134c9782148fc03484d795/160816-editorial.JPG" className="d-block w-100" alt="Hospital3"/><div className="carousel-caption"><h5>Your Health, Our Priority</h5><p>We care like family.</p></div></div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target={'#'+id} data-bs-slide="prev"><span className="carousel-control-prev-icon"></span><span className="visually-hidden">Previous</span></button>
      <button className="carousel-control-next" type="button" data-bs-target={'#'+id} data-bs-slide="next"><span className="carousel-control-next-icon"></span><span className="visually-hidden">Next</span></button>
    </div>
  )
}
