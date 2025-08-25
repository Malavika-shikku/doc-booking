import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Arun Kumar",
    text: "The doctors here are so caring and helpful. Booking was very easy!",
    photo: "https://tse1.mm.bing.net/th/id/OIP.AwGBn0RaiFXEpXemdj-2LQHaLG?pid=Api&P=0&h=180"
  },
  {
    id: 2,
    name: "Divya Nair",
    text: "I had a great experience, the hospital is well maintained and staff are friendly.",
    photo: "https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
  },
  {
    id: 3,
    name: "Ravi Menon",
    text: "Quick appointment process and highly professional doctors. Highly recommended!",
    photo: "https://imanetwork.org/wp-content/uploads/2025/02/Lawrence-R.-Armstrong.jpg"
  }
   
];

export default function TestimonialsCarousel() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">What Our Patients Say</h2>

      <div
        id="testimonialCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        {/*  Indicators (dots) */}
        <div className="carousel-indicators">
          {testimonials.map((t, index) => (
            <button
              key={t.id}
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-current={index === 0 ? "true" : "false"}
              aria-label={`Slide ${index + 1}`}
            ></button>
          ))}
        </div>

        {/*  Carousel items */}
        <div className="carousel-inner">
          {testimonials.map((t, index) => (
            <div
              key={t.id}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <div className="d-flex flex-column align-items-center text-center p-4">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="rounded-circle mb-3"
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    border: "3px solid #f0f0f0"
                  }}
                />
                <p className="fst-italic">"{t.text}"</p>
                <h6 className="fw-bold mt-2">{t.name}</h6>
              </div>
            </div>
          ))}
        </div>

        {/*  Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}