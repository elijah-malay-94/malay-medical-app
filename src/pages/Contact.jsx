import React from "react";
import "./../styles/contact.css";

export default function ContactSection() {
  return (
    <section className="contact-section container">
      <h2>
        Con<span className="underline">tact Us</span>
      </h2>

      <div className="contact-wrapper">
        {/* Left: Contact Info */}
        <div className="contact-info">
          <h3>Opening Hours</h3>
          <h5>Monday-Friday: 9am to 7pm</h5>
          <h5>Saturday: 9am to 4pm</h5>
          <h5>Sunday: Close</h5>
          <hr />
          <h3>Contact Info</h3>
          <p>Address: 123 Medical Avenue, City</p>
          <p>Phone: +00000000000</p>
          <p>Email: info@drmalayclinic.com</p>
        </div>

        {/* Right: Contact Form */}
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <textarea placeholder="Message" rows="5" required></textarea>
            <button type="submit" className="btn full">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
