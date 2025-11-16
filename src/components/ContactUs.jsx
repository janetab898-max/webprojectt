import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

const ContactUs = () => {
  return (
    <section
      className="contactus-section py-5"
      style={{ backgroundColor: "#4d463f" }}
    >
      <div className="container">
        <div className="row justify-content-between align-items-start">

          <div className="col-md-6 mb-4">
            <div className="contact-card p-4">
              <h1 className="text-white mb-4">Get in Touch</h1>
              <form>
                <div className="mb-3">
                  <label className="form-label text-white">Full Name</label>
                  <input
                    type="text"
                    className="form-control contact-input"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-white">Email</label>
                  <input
                    type="email"
                    className="form-control contact-input"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-white">Message</label>
                  <textarea
                    className="form-control contact-input"
                    rows="5"
                    placeholder="Write your message"
                  ></textarea>
                </div>
                <button type="submit" className="btn contact-btn px-4">
                  Send Message
                </button>
              </form>
            </div>
          </div>

          
          <div className="col-md-5 text-white">
            <h1 className="mb-4">Our Information</h1>
           <p>📍 <strong>Address:</strong> 123 Main Street, Toronto, Canada</p>
            <p>📞 <strong>Phone:</strong> +123 456 7890</p>
            <p>✉️ <strong>Email:</strong> Rstate123@gmail.com</p>
            <p>⏰ <strong>Office Hours:</strong> Mon-Fri 9:00am - 6:00pm</p>
            <p>💡 You can reach out to us anytime, and we will get back to you promptly.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactUs;
