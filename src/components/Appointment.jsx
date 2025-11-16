import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Appointment = () => {
  return (
    <section className="appointment-section">
      <div className="form-container">
        <h1>Book Your Appointment</h1>
        <form className="row g-3">
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Full Name" required/>
          </div>
          <div className="col-md-6">
            <input type="email" className="form-control" placeholder="Email" required />
          </div>
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Phone" required/>
          </div>
          <div className="col-md-6">
            <select className="form-control">
              <option>Select Property Type</option>
              <option>Rent</option>
              <option>Sale</option>
            </select>
          </div>
          <div className="col-md-6">
            <input type="date" className="form-control" placeholder="Preferred Day" required />
          </div>
          <div className="col-md-6">
  <label className="form-label text-white">Preferred Time</label>
  <input type="time" className="form-control" />
</div>

          <div className="col-md-12">
            <select className="form-control">
              <option>Schedule a visit or online meeting?</option>
              <option>In-person Visit</option>
              <option>Online Meeting</option>
            </select>
          </div>
          <div className="col-md-12">
            <textarea
              className="form-control"
              rows="4"
              placeholder="Message"
            ></textarea>
          </div>
          <div className="col-12 text-center">
            <button type="submit" className="btn btn-book">
              Book Now
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Appointment;
