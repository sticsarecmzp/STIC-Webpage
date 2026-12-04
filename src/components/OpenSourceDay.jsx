import React, { useState, useEffect } from "react";
import "./OpenSourceDay.css";

const SLIDE_IMAGES = Array.from({ length: 14 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    src: `/assets/open-source-day/event-${num}.jpeg`,
    alt: `Open Source Day 2026 moment ${i + 1}`,
    caption: `Open Source Day 2026 — Moment ${i + 1}`,
  };
});

const SPEAKERS_AND_GUESTS = [
  "Ankit Kumar Verma",
  "T Ebenezer Rao",
  "Abhinisht Singh",
  "Vaishnavi Mishra",
  "Shweta Mishra",
  "Aryan Dubey",
  "Anshuman Rai",
  "Mahin Farooqui",
  "Animesh Pathak",
];

const SUPPORTING_COMMUNITIES = [
  "GDG Prayagraj [official]",
  "TFUG Prayagraj [ML Prayagraj]",
  "Wikiclub Tech India (Part of OKI-IIITH) Samrat Ashok Rajkiya Engineering College Mirzapur",
  "Events",
];

const CORE_ORGANIZING_TEAM = [
  "Pawan Kumar Yadav",
  "Aditi Yadav",
  "Ayush Mishra",
  "Sidhant Maurya",
  "Shital Kushwaha",
  "Khushi Umrao",
];

const ADDITIONAL_TEAM_MEMBERS = [
  "Anjesh Udit",
  "Harshita Mishra",
  "Om Prakash Kumar",
];

export default function OpenSourceDay() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = SLIDE_IMAGES.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, totalSlides]);

  const currentSlide = SLIDE_IMAGES[currentIndex];

  return (
    <section id="open-source-day-2026" className="osd-section">
      {/* Event Card & Description */}
      <div className="osd-card">
        <h2>Open Source Day 2026</h2>
        <p className="osd-description">
          This part of Open Source Day was all about exploring, learning, and
          trying things out!
        </p>

        <ul className="osd-highlights">
          <li>
            Three valuable learning experiences, fresh ideas, and new
            possibilities — all in one event!
          </li>
          <li>
            14 photo moments from sessions, interactive talks, and community
            activities
          </li>
          <li>Connect with us on other platforms...</li>
        </ul>

        {/* Automatic Photo Carousel (3s interval + Prev/Next) */}
        <div
          className="osd-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="osd-slide-frame">
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="osd-slide-img"
            />
            <div className="osd-slide-caption">
              <span>{currentSlide.caption}</span>
              <span>
                {currentIndex + 1} / {totalSlides}
              </span>
            </div>
          </div>

          <div className="osd-carousel-controls">
            <button type="button" onClick={handlePrev}>
              Previous
            </button>
            <button type="button" onClick={handleNext}>
              Next
            </button>
          </div>

          <div className="osd-dots">
            {SLIDE_IMAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                className={idx === currentIndex ? "active" : ""}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Sessions: WikiClub, Kaggle, Women in Tech */}
      <div className="osd-grid">
        <div className="osd-box">
          <h3>WikiClub Session</h3>
          <p>
            Participants explored the idea behind WikiClub, its community,
            opportunities, and practical ways to get involved.
          </p>
        </div>
        <div className="osd-box">
          <h3>Kaggle Session</h3>
          <p>
            We dived into Kaggle, discovering its features, learning how to use
            the platform, and exploring opportunities in data science and
            machine learning through practical demonstrations.
          </p>
        </div>
        <div className="osd-box">
          <h3>Women in Tech</h3>
          <p>
            An inspiring session celebrating women in technology, their
            contributions, and the importance of building a more inclusive tech
            community.
          </p>
        </div>
      </div>

      {/* Speakers, Director & Faculty, Organizing Team */}
      <div className="osd-grid">
        <div className="osd-box">
          <h3>Speakers & Guests</h3>
          <p>{SPEAKERS_AND_GUESTS.join(", ")}</p>
        </div>

        <div className="osd-box">
          <h3>Director & Faculty</h3>
          <p>
            <strong>Director:</strong> Prof. K. S. Verma
          </p>
          <p>
            <strong>Faculty Coordinator:</strong> Dr. Amit Kumar Tiwari
          </p>
          <p>
            <strong>Faculty Mentors:</strong> Dr. Abhinav Gupta, Dr. Prince
            Rajpoot
          </p>
        </div>

        <div className="osd-box">
          <h3>Organising Team & Volunteers</h3>
          <p>
            <strong>Core Team:</strong> {CORE_ORGANIZING_TEAM.join(", ")}
          </p>
          <p>
            <strong>Team Members:</strong> {ADDITIONAL_TEAM_MEMBERS.join(", ")}
          </p>
          <p>
            <strong>Supporting Communities:</strong>{" "}
            {SUPPORTING_COMMUNITIES.join(", ")}
          </p>
        </div>
      </div>

      {/* Event Gallery */}
      <div className="osd-gallery-section">
        <h3>Event Gallery</h3>
        <div className="osd-gallery-grid">
          {SLIDE_IMAGES.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              className="osd-thumb-btn"
              onClick={() => setCurrentIndex(idx)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
