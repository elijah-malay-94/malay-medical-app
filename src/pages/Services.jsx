import React, { useEffect, useRef, useState } from "react";
import "./../styles/services.css";

import assistant1 from "../assets/ai-generated7.jpg";
import assistant2 from "../assets/ai-generated8.png";
import assistant3 from "../assets/ai-generated6.jpg";

import client1 from "../assets/adult.jpg";
import client2 from "../assets/ai-g3.jpg";
import client3 from "../assets/ai-gm.jpg";

export default function Services() {
  /** SERVICES DATA */
  const services = [
    { icon: "💊", title: "Medicine", time: "30min", price: "$50", description: "Professional medicine consultations and treatments." },
    { icon: "🩺", title: "Checkup", time: "45min", price: "$70", description: "Comprehensive full-body health checkups." },
    { icon: "💉", title: "Vaccination", time: "20min", price: "$40", description: "Flu shots and essential immunizations." },
    { icon: "🩹", title: "First Aid", time: "15min", price: "$30", description: "Quick first-aid treatment for minor injuries." },
    { icon: "🧬", title: "Diagnostics", time: "60min", price: "$100", description: "Blood tests and diagnostic services." },
    { icon: "🩻", title: "X-ray", time: "30min", price: "$80", description: "High-quality X-ray imaging." },
    { icon: "🏠", title: "Home Visits", time: "60min", price: "$120", description: "Doctor visits you at home." },
    { icon: "🏥", title: "Hospital Care", time: "Varies", price: "Varies", description: "Complete care at our clinic." },
  ];

  /** ASSISTANTS DATA */
  const assistants = [
    {
      img: assistant1,
      name: "Nurse Maria Lopez",
      role: "Assistant Nurse",
      about: "Maria supports clinical procedures, patient triage and vital sign monitoring, ensuring every patient receives careful and thorough treatment."
    },
    {
      img: assistant2,
      name: "Nurse John Carter",
      role: "Assistant Nurse",
      about: "John coordinates appointments, assists in examinations and provides essential patient guidance for medication and aftercare."
    },
    {
      img: assistant3,
      name: "Nurse Aisha Khan",
      role: "Assistant Nurse",
      about: "Aisha manages patient records, prepares equipment and helps with preventive health programs and community outreach."
    }
  ];

  /** TESTIMONIALS DATA */
  const testimonials = [
    {
      img: client1,
      name: "Luca Rossi",
      contact: "Craft Artist • +39 333 111 222",
      profession:
        "Luca is a wood sculptor and restoration artist. He appreciates our friendly care, fast service and professional follow-ups that fit his busy creative schedule."
    },
    {
      img: client2,
      name: "Sofia Bianchi",
      contact: "Graphic Designer • +39 333 333 444",
      profession:
        "Sofia is a freelance graphic designer who values empathy and clarity in healthcare. She trusts our clinic for preventive care and consistent communication."
    },
    {
      img: client3,
      name: "Marco Romano",
      contact: "Photographer • +39 333 555 666",
      profession:
        "Marco is a professional photographer. He praises our efficient booking system and thorough checkups that allow him to continue working without delays."
    }
  ];

  /** CAROUSEL LOGIC */
  const [current, setCurrent] = useState(0);
  const slideCount = testimonials.length;
  const intervalRef = useRef(null);

  useEffect(() => {
    startAutoSlide();
    return stopAutoSlide;
  }, []);

  function startAutoSlide() {
    stopAutoSlide();
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slideCount); // only RIGHT → LEFT
    }, 4500);
  }

  function stopAutoSlide() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  function goTo(index) {
    setCurrent(index);
    startAutoSlide();
  }

  return (
    <main>
      {/* SERVICES */}
      <section className="services-section container">
        <h2>Ser<span className="underline">vi</span>ces</h2>

        <div className="services-cards">
          {services.map((service, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <h5>{service.time} • {service.price}</h5>
              <p>{service.description}</p>
              <button
                className="btn"
                onClick={() => (window.location.href = "/booking")}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ASSISTANTS */}
      <section className="assistants-section container">
        <h2 className="assist-title">
          Meet m<span className="underline-range">y As</span>sistant
        </h2>

        <div className="assistants-grid">
          {assistants.map((a, idx) => (
            <div className="assistant-card" key={idx}>
              <div className="assistant-media">
                <img src={a.img} alt={a.name} />
                <div className="assistant-socials">
                  <a href="#">F</a>
                  <a href="#">T</a>
                  <a href="#">I</a>
                  <a href="#">G+</a>
                </div>
              </div>

              <div className="assistant-body">
                <h3>{a.name}</h3>
                <h5>{a.role}</h5>
                <p>{a.about}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="testimonials-overlay">
          <div className="container testimonials-inner">
            <h2 className="test-title">
              Happ<span className="underline-range">y C</span>lient
            </h2>

            <div className="carousel">
              <div
                className="carousel-track"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {testimonials.map((t, i) => (
                  <div className="carousel-slide" key={i}>
                    <div className="slide-media">
                      <img src={t.img} alt={t.name} />
                    </div>

                    <div className="slide-body">
                      <h3>{t.name}</h3>
                      <h5>{t.contact}</h5>
                      <p>{t.profession}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* DOTS */}
              <div className="carousel-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === current ? "active" : ""}`}
                    onClick={() => goTo(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
