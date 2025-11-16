import React from "react";

const testimonials = [
  {
    name: "Sarah M.",
    review:
      "RSTATES helped me find my dream apartment quickly. The service was amazing!",
    image:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=200&h=200&crop=faces",
  },
  {
    name: "Daniel K.",
    review:
      "Very professional! Great listings and smooth communication throughout.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&crop=faces",
  },
  {
    name: "Martha L.",
    review:
      "I loved how easy the process was. Highly recommended for home buyers!",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.e7yVy2ZQIU810Vb6Kvd_mAHaE8?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

export default function Testimonial() {
  return (
    <section className="testimonial-section">
      <h1 className="testimonial-title"> Testimonials </h1>

      <div className="testimonial-container">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <img src={item.image} alt={item.name} className="testimonial-img" />

            <p className="testimonial-review">"{item.review}"</p>

            <h4 className="testimonial-name">{item.name}</h4>

            <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
          </div>
        ))}
      </div>
    </section>
  );
}
