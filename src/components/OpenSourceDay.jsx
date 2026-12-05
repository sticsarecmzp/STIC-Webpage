import React, { useState, useEffect } from "react";
import "./OpenSourceDay.css";

const SIDE_CARD_IMAGE = "/assets/open-source-day/event-13.jpeg";

const SLIDE_IMAGES = Array.from({ length: 14 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    src: `/assets/open-source-day/event-${num}.jpeg`,
    alt: `Open Source Day 2026 moment ${i + 1}`,
    caption: `Open Source Day 2026 @ SAREC Mirzapur — Moment ${i + 1}`,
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
  const [expandedPhoto, setExpandedPhoto] = useState(null);

  const totalSlides = SLIDE_IMAGES.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isPaused || Boolean(expandedPhoto)) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, expandedPhoto, totalSlides]);

  const currentSlide = SLIDE_IMAGES[currentIndex];

  const handleOpenCarouselModal = () => {
    setExpandedPhoto({
      src: currentSlide.src,
      alt: currentSlide.alt,
      caption: `${currentSlide.caption} (${currentIndex + 1} / ${totalSlides})`,
      isCarousel: true,
    });
  };

  const handleOpenSideImageModal = (label) => {
    setExpandedPhoto({
      src: SIDE_CARD_IMAGE,
      alt: `Open Source Day 2026 @ SAREC Mirzapur — ${label}`,
      caption: `Open Source Day 2026 @ SAREC Mirzapur — ${label} (event-13.jpeg)`,
      isCarousel: false,
    });
  };

  return (
    <section id="open-source-day-2026" className="osd-wrapper">
      <div className="osd-cards-row">
        {/* Card 1: 3-Second Auto Photo Carousel + Thumbnails */}
        <article
          className="osd-event-card osd-card-featured"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="osd-media-box">
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              className="osd-main-img"
            />
            <div className="osd-media-overlay">
              <span className="osd-media-caption">
                {currentSlide.caption} ({currentIndex + 1}/{totalSlides})
              </span>
              <button
                type="button"
                className="osd-expand-btn"
                onClick={handleOpenCarouselModal}
              >
                &#8599; Expand
              </button>
            </div>
          </div>

          <div className="osd-thumb-strip">
            {SLIDE_IMAGES.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                className={`osd-thumb-item ${idx === currentIndex ? "is-active" : ""}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Select photo ${idx + 1}`}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
              </button>
            ))}
          </div>

          <div className="osd-badge-row">
            <span className="osd-badge osd-badge-amber">OPEN SOURCE DAY 2026</span>
            <span className="osd-meta-tag">Auto Slide (3s)</span>
            <span className="osd-meta-right">SAREC Mirzapur</span>
          </div>

          <h2 className="osd-card-title">
            Open Source Day (Collab: WikiClub Tech &amp; GDG Prayagraj)
          </h2>

          <p className="osd-card-text">
            This part of Open Source Day was all about exploring, learning, and
            trying things out! Three valuable learning experiences, fresh ideas,
            and new possibilities — all in one event.
          </p>

          <div className="osd-highlight-box">
            <div className="osd-highlight-label">HIGHLIGHTS:</div>
            <p>
              Hands-on WikiClub, Kaggle, and Women in Tech sessions, curated
              event moments including event-13.jpeg, speakers, faculty guidance,
              and community collaboration. Connect with us on other platforms!
            </p>
          </div>

          <div className="osd-card-actions">
            <button
              type="button"
              className="osd-btn-primary"
              onClick={handleOpenCarouselModal}
            >
              View Full Photo &#8599;
            </button>
            <button
              type="button"
              className="osd-btn-secondary"
              onClick={handleNext}
            >
              Next Slide &rarr;
            </button>
          </div>
        </article>

        {/* Card 2: WikiClub, Kaggle & Women in Tech Sessions + Bottom Space Image */}
        <article className="osd-event-card">
          <div className="osd-badge-row">
            <span className="osd-badge osd-badge-teal">TRACK SESSIONS</span>
            <span className="osd-meta-tag">3 Sessions</span>
          </div>

          <h3 className="osd-card-title">
            WikiClub, Kaggle &amp; Women in Tech Sessions
          </h3>

          <div className="osd-session-list">
            <div className="osd-session-item">
              <h4>WikiClub Session</h4>
              <p>
                Participants explored the idea behind WikiClub, its community,
                opportunities, and practical ways to get involved.
              </p>
            </div>

            <div className="osd-session-item">
              <h4>Kaggle Session</h4>
              <p>
                We dived into Kaggle, discovering its features, learning how to
                use the platform, and exploring opportunities in data science and
                machine learning through practical demonstrations.
              </p>
            </div>

            <div className="osd-session-item">
              <h4>Women in Tech</h4>
              <p>
                An inspiring session celebrating women in technology, their
                contributions, and the importance of building a more inclusive
                tech community.
              </p>
            </div>
          </div>

          <div className="osd-highlight-box">
            <div className="osd-highlight-label">SUPPORTING COMMUNITIES:</div>
            <p>{SUPPORTING_COMMUNITIES.join(" • ")}</p>
          </div>

          <div className="osd-side-image-slot" style={{ marginTop: "auto", paddingTop: "1rem" }}>
            <img
              src={SIDE_CARD_IMAGE}
              alt="Open Source Day 2026 @ SAREC Mirzapur — Track Sessions"
              className="osd-side-card-img"
              loading="lazy"
              onClick={() => handleOpenSideImageModal("Track Sessions")}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
                cursor: "pointer",
                display: "block",
              }}
            />
          </div>
        </article>

        {/* Card 3: Speakers, Director, Faculty & Organising Team + Bottom Space Image */}
        <article className="osd-event-card">
          <div className="osd-badge-row">
            <span className="osd-badge osd-badge-teal">PEOPLE &amp; MENTORS</span>
            <span className="osd-meta-tag">Speakers &amp; Team</span>
          </div>

          <h3 className="osd-card-title">
            Speakers, Guests, Leadership &amp; Organising Team
          </h3>

          <div className="osd-info-block">
            <strong>Speakers &amp; Guests:</strong>
            <p>{SPEAKERS_AND_GUESTS.join(", ")}</p>
          </div>

          <div className="osd-info-block">
            <strong>Director &amp; Faculty:</strong>
            <p>
              Director: Prof. K. S. Verma | Faculty Coordinator: Dr. Amit Kumar
              Tiwari | Faculty Mentors: Dr. Abhinav Gupta &amp; Dr. Prince
              Rajpoot
            </p>
          </div>

          <div className="osd-highlight-box">
            <div className="osd-highlight-label">ORGANISING TEAM:</div>
            <p>
              <strong>Core Team:</strong> {CORE_ORGANIZING_TEAM.join(", ")}.{" "}
              <strong>Team Members:</strong>{" "}
              {ADDITIONAL_TEAM_MEMBERS.join(", ")}, and all volunteers.
            </p>
          </div>

          <div className="osd-side-image-slot" style={{ marginTop: "auto", paddingTop: "1rem" }}>
            <img
              src={SIDE_CARD_IMAGE}
              alt="Open Source Day 2026 @ SAREC Mirzapur — Speakers & Organising Team"
              className="osd-side-card-img"
              loading="lazy"
              onClick={() => handleOpenSideImageModal("Speakers & Organising Team")}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
                cursor: "pointer",
                display: "block",
              }}
            />
          </div>
        </article>
      </div>

      {expandedPhoto && (
        <div
          className="osd-modal-backdrop"
          onClick={() => setExpandedPhoto(null)}
        >
          <div
            className="osd-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={expandedPhoto.src}
              alt={expandedPhoto.alt}
              className="osd-modal-img"
            />
            <div className="osd-modal-bar">
              <span>{expandedPhoto.caption}</span>
              <div className="osd-modal-btns">
                {expandedPhoto.isCarousel && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        handlePrev();
                        const prevIdx =
                          currentIndex === 0 ? totalSlides - 1 : currentIndex - 1;
                        const prevSlide = SLIDE_IMAGES[prevIdx];
                        setExpandedPhoto({
                          src: prevSlide.src,
                          alt: prevSlide.alt,
                          caption: `${prevSlide.caption} (${prevIdx + 1} / ${totalSlides})`,
                          isCarousel: true,
                        });
                      }}
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleNext();
                        const nextIdx =
                          currentIndex === totalSlides - 1 ? 0 : currentIndex + 1;
                        const nextSlide = SLIDE_IMAGES[nextIdx];
                        setExpandedPhoto({
                          src: nextSlide.src,
                          alt: nextSlide.alt,
                          caption: `${nextSlide.caption} (${nextIdx + 1} / ${totalSlides})`,
                          isCarousel: true,
                        });
                      }}
                    >
                      Next
                    </button>
                  </>
                )}
                <button type="button" onClick={() => setExpandedPhoto(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
