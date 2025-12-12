import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./../styles/centerbar.css";

export default function Centerbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <div className="centerbar-wrapper">
      <nav className="centerbar">
        {/* Brand */}
        <div className="brand"><strong>Dr. Malay Clinic</strong></div>

        {/* Mobile toggle */}
        <div className="mobile-toggle" onClick={toggleMobileMenu}>
          ☰
        </div>

        {/* Nav links */}
        <ul className={`nav ${mobileOpen ? "open" : ""}`}>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/booking">Booking</NavLink></li>

          {/* Pages dropdown */}
          <li className="dropdown-parent">
            <span className="dropdown-label" onClick={toggleDropdown}>
              Pages ▾
            </span>
            <div className={`dropdown ${dropdownOpen ? "show" : ""}`}>
              <NavLink to="/booking" onClick={() => setDropdownOpen(false)}>Login</NavLink>
              <NavLink to="/booking" onClick={() => setDropdownOpen(false)}>Register</NavLink>
            </div>
          </li>

          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>

        {/* Book button */}
        <div>
          <button className="book-btn" onClick={() => window.location.href="/booking"}>
            Book
          </button>
        </div>
      </nav>
    </div>
  );
}
