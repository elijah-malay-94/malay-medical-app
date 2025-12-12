import React from "react";
import "./../styles/about.css";
import aboutImg from "../assets/doctor-mm.png"

export default function About() {
  return (
    <section className="about-section container">
      <div className="about-content">
        {/* Left: Doctor Image */}
        <div className="about-image">
          <img src={aboutImg} alt="Dr. Malay" />
        </div>

        {/* Right: Text Content */}
        <div className="about-text">
          <h2>
            <span className="underline">Ab</span>out Dr. Malay
          </h2>

          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-google-plus"></i></a>
          </div>

          <p>
            Dr. Malay has been serving families with compassionate healthcare for over 15 years. 
            Specializing in general medicine, preventative care, and personalized treatment plans, 
            he ensures every patient feels valued and cared for. His dedication to the medical profession 
            has earned him recognition among patients and peers alike, making his clinic a trusted choice 
            for family healthcare.
          </p>

          <button className="btn" onClick={() => window.location.href="/booking"}>
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}
