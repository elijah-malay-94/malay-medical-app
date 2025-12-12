import React from "react";
import "./../styles/hero.css";
import ambulance from "../assets/ambulance.png"; // <-- IMPORT YOUR AMBULANCE IMAGE

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content container">
        <h1>Dr. Malay:Medical Center</h1>
        <h3>Your Family Doctor</h3>

        <button
          className="btn"z
          onClick={() => (window.location.href = "/booking")}
        >
          Book an Appointment
        </button>

        {/* MOVING AMBULANCE */}
        <div className="ambulance-wrapper">
          <img src={ambulance} className="ambulance" alt="ambulance" />
        </div>
      </div>
    </section>
  );
}
