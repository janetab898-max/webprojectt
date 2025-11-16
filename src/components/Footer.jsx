import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  return (
    <footer
      className="text-white py-4"
      style={{ backgroundColor: "#3c3630" }}
    >
      <div className="container">
        <div className="row justify-content-between">

          <div className="col-md-4 mb-3">
            <h3 className="fw-bold"> RSTATES</h3>
            <p className="mt-2">
              Your trusted real estate partner.  
              Helping you find your dream home with confidence ✨
            </p>

           
            <div className="d-flex gap-3 mt-3 fs-4">

              <a href="#" className="text-white social-icon">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#" className="text-white social-icon">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#" className="text-white social-icon">
                <i className="bi bi-tiktok"></i>
              </a>

              <a href="#" className="text-white social-icon">
                <i className="bi bi-whatsapp"></i>
              </a>

              <a href="#" className="text-white social-icon">
                <i className="bi bi-linkedin"></i>
              </a>

            </div>
          </div>

         
          <div className="col-md-3 mb-3">
            <h5 className="fw-bold mb-3">🔗 Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/featured" className="footer-link">Featured</a></li>
              <li><a href="/testimonials" className="footer-link">Testimonials</a></li>
              <li><a href="/contact" className="footer-link">Contact Us</a></li>
            </ul>
          </div>

          
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold mb-3">📞 Contact Us</h5>
            <p className="mb-1">📍 Addis Ababa, Ethiopia</p>
            <p className="mb-1">📧 info@rstates.com</p>
            <p className="mb-1">📱 +251 900 000 000</p>
            <p>🕒 Mon - Fri: 9am - 6pm</p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} RSTATES — All Rights Reserved 🌟
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
