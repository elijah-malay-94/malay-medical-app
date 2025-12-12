import React from "react";
import Hero from "../components/Hero";
import About from "../pages/About"
import Services from "../pages/Services";
import ContactSection from "../pages/Contact";
import Centerbar from "../components/Centerbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Centerbar */}
      <Centerbar />

      {/* About Section */}
      <About />

      {/* Services Section */}
      <Services />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
