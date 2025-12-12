import React from "react";
import "./../styles/booking.css";

export default function Booking() {
  return (
    <section className="booking-section container">
      <h2>Book an Appointment</h2>
      <div className="booking-forms">

        {/* LEFT FORM */}
        <form className="booking-form">
          <input type="text" placeholder="Name e.g. Elia" />
          <input type="text" placeholder="Mobile e.g. +0000000" />
          <input type="text" placeholder="Appointment Date MM/DD/YYYY" />
          <input type="text" placeholder="Special Request" />
          <button className="btn" type="button" onClick={() => alert("Submitted")}>
            Book Now
          </button>
        </form>

        {/* RIGHT FORM */}
        <form className="booking-form">
          <input type="email" placeholder="Email e.g. email@" />
          <select>
            <option>Select a Service</option>
            <option>Health Checkup</option>
            <option>Flu Shots</option>
            <option>Blood Test</option>
            <option>Physical Exams</option>
            <option>Prevention</option>
            <option>Family Planning</option>
            <option>Home Visits</option>
            <option>Insurance</option>
          </select>
          <input type="text" placeholder="Appointment Time HH:MM AM/PM" />
          <button className="btn" type="button" onClick={() => alert("Submitted")}>
            Book Now
          </button>
        </form>
      </div>

      {/* FREE CONSULTATION */}
      <div className="free-consult">
        <h2>Get Free Consultation</h2>
        <button className="btn full">Your email goes here</button>
        <button className="btn full">Submit</button>
      </div>

      {/* CALL HELP */}
      <div className="need-help">
        <h2>Need help? Call me 24/7 at +00000000000</h2>
      </div>
    </section>
  );
}
