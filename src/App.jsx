import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Centerbar from "./components/Centerbar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Routes>
      {/* Home page: all sections (Hero, About, Services, ContactSection inside Home) */}
      <Route path="/" element={<Home />} />

      {/* About page */}
      <Route path="/about" element={
        <>
          <Centerbar />
          <About />
          <Footer />
        </>
      } />

      {/* Services page */}
      <Route path="/services" element={
        <>
          <Centerbar />
          <Services />
          <Footer />
        </>
      } />

      {/* Booking page */}
      <Route path="/booking" element={
        <>
          <Centerbar />
          <Booking />
          <Footer />
        </>
      } />

      {/* Contact page */}
      <Route path="/contact" element={
        <>
          <Centerbar />
          <Contact />
          <Footer />
        </>
      } />
    </Routes>
  );
}
