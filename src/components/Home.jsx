import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "../App.css";
import backgroundImg from "../assets/real.jpg";

function Home({ scrollToSection, refs }) {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
  
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${backgroundImg})` }}
      ref={refs.homeRef}
    >
   
      <header className="home-header">
        <div className="home-logo d-flex align-items-center">
          <img
            src="/logo1.jpg"
            alt="RSTATES Logo"
            style={{
              width: "45px",
              height: "45px",
              objectFit: "cover",
              borderRadius: "8px",
              marginRight: "10px",
            }}
          />
          <span>RSTATES</span>
        </div>

        <nav className="home-nav">
          <a onClick={() => scrollToSection(refs.homeRef)}>Home</a>
          <a onClick={() => scrollToSection(refs.featureRef)}>Features</a>
          <a onClick={() => scrollToSection(refs.roomsRef)}>Rooms</a>
          <a onClick={() => scrollToSection(refs.testimonialRef)}>Testimonials</a>
          <a onClick={() => scrollToSection(refs.appointmentRef)}>Appointment</a>
          <a onClick={() => scrollToSection(refs.contactRef)}>Contact Us</a>
        </nav>

        <div>
          <button className="btn btn-outline-light d-flex align-items-center">
            <i className="bi bi-calendar2-check me-2"></i> Book Appointment
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main
        className={`home-main ${heroVisible ? "hero-fade-in" : "hero-fade-out"}`}
      >
        <h1>LET'S FIND YOUR DREAM HOME</h1>
        <p>Exclusive listings, competitive prices, and expert guidance — all in one place.</p>
        <button className="btn btn-lg btn-light d-flex align-items-center">
          <i className="bi bi-house-door-fill me-2"></i> Explore Properties
        </button>
      </main>
    </div>
  );
}

export default Home;
