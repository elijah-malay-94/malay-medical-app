import React from "react";
import "./../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT SIDE */}
        <div className="footer-left">
          <h3>Dr. Malay Clinic</h3>
          <p>
            Providing trusted family healthcare with compassion, experience, and
            dedication to your wellbeing.
          </p>
        </div>

        {/* RIGHT SIDE: Quick Links */}
        <div className="footer-right">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/booking">Booking</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* RIGHT SIDE: Contact Info */}
        <div className="footer-right">
          <h4>Contact Info</h4>
          <p>Phone: +00000000000</p>
          <p>Email: info@drmalayclinic.com</p>
          <p>Location: Medical Avenue, City</p>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Dr. Malay Medical Center — All Rights Reserved.
      </div>
    </footer>
  );
}
