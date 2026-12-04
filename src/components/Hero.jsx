import React, { useState, useEffect } from 'react';
import { ArrowDown, Bell, Mail, UserPlus, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { COMMUNITY_INFO, COMMUNITY_STATS, NOTICES_AND_EVENTS } from '../data/communityData';

const HERO_EVENT_PHOTOS = Array.from({ length: 14 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    src: `/assets/open-source-day/event-${num}.jpeg`,
    alt: `Open Source Day 2026 @ SAREC Mirzapur — Moment ${i + 1}`,
    caption: `Open Source Day 2026 — Moment ${i + 1} / 14`,
  };
});

export default function Hero() {
  const upcomingEvents = NOTICES_AND_EVENTS.filter(
    (n) => n.type === 'upcoming' || Boolean(n.poster)
  );

  const [currentNoticeIdx, setCurrentNoticeIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through upcoming announcements if more than one exists
  useEffect(() => {
    if (upcomingEvents.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentNoticeIdx((prev) => (prev + 1) % upcomingEvents.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [upcomingEvents.length]);

  // Auto-cycle through event photos every 3 seconds
  useEffect(() => {
    if (isPaused) return;
    const photoTimer = setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % HERO_EVENT_PHOTOS.length);
    }, 3000);
    return () => clearInterval(photoTimer);
  }, [isPaused]);

  const activeNotice = upcomingEvents[currentNoticeIdx] || NOTICES_AND_EVENTS[0];
  const activePhoto = HERO_EVENT_PHOTOS[photoIdx] || HERO_EVENT_PHOTOS[0];

  const handleNextPhoto = () => {
    setPhotoIdx((prev) => (prev + 1) % HERO_EVENT_PHOTOS.length);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRegister = () => {
    window.history.pushState({}, '', '/register');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="top" className="hero-section">
      <div className="container">

        {/* Hero Section: Two-Column Layout */}
        <div className="hero-grid-2col">

          {/* Left Column: Headline, Description & Actions */}
          <div className="hero-left-content">

            <div className="hero-branding-group">
              <h1 className="hero-title-main">
                {COMMUNITY_INFO.name}
              </h1>

              <h2 className="hero-tagline-text">
                {COMMUNITY_INFO.fullName}
              </h2>
            </div>

            <p className="hero-tagline-motto">
              &ldquo;{COMMUNITY_INFO.tagline}&rdquo;
            </p>

            <p className="hero-description">
              The student developer community at SAREC Mirzapur. Code together, master DSA, and build open-source software.
            </p>

            {/* Hero Action Buttons */}
            <div className="hero-actions">

              {/* WhatsApp Community Button */}
              <a
                href={COMMUNITY_INFO.whatsappGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                title="Join STIC WhatsApp Community"
              >
                <WhatsAppIcon size={16} />
                <span>Join WhatsApp</span>
              </a>

              {/* How It Works Button */}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollToSection('workflow')}
              >
                <span>Workflow</span>
                <ArrowDown size={15} strokeWidth={2.5} />
              </button>

              {/* Notices & Events Button */}
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => scrollToSection('notices')}
              >
                <Bell size={15} strokeWidth={2} />
                <span>Events</span>
              </button>

              {/* Connect With Us Button */}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                <Mail size={16} strokeWidth={2} />
                <span>Contact</span>
              </button>

            </div>
          </div>

          {/* Right Column: Featured Upcoming Event Announcement & 3s Photo Carousel */}
          <div
            className="hero-right-showcase"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="neo-card hero-event-notice-card">

              {/* Live Header Bar */}
              <div className="hero-notice-header">
                <div className="hero-notice-live-pill">
                  <span className="live-dot" aria-hidden="true" />
                  <span>Upcoming Event</span>
                </div>
                <span className="hero-notice-badge">
                  {activeNotice.category || 'Workshop'}
                </span>
              </div>

              {/* Event Photo Carousel Showcase */}
              <div
                className="hero-notice-poster-box"
                onClick={handleNextPhoto}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleNextPhoto();
                  }
                }}
                title="Click for next photo (auto-slides every 3s)"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="hero-notice-poster-img"
                  loading="eager"
                />
                <div className="hero-notice-poster-hover-tag">
                  <span>{activePhoto.caption} &bull; Next &rarr;</span>
                </div>
              </div>

              {/* Event Content & Details */}
              <div className="hero-notice-content">
                <h3
                  className="hero-notice-title"
                  onClick={() => scrollToSection('notices')}
                  title="Click to jump to Notice Board"
                >
                  {activeNotice.title}
                </h3>

                <div className="hero-notice-meta-line">
                  <div className="hero-notice-meta-item">
                    <Calendar size={13} strokeWidth={2} />
                    <span>{activeNotice.date}</span>
                  </div>
                  <div className="hero-notice-meta-item">
                    <MapPin size={13} strokeWidth={2} />
                    <span>Central Computer Lab</span>
                  </div>
                </div>

                <div className="hero-notice-action-row">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm hero-notice-btn"
                    onClick={handleRegister}
                  >
                    <UserPlus size={14} strokeWidth={2.2} />
                    <span>Register Now</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm hero-notice-btn"
                    onClick={() => scrollToSection('notices')}
                  >
                    <span>Full Notice</span>
                    <ArrowRight size={13} strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              {/* Carousel dots if multiple upcoming announcements */}
              {upcomingEvents.length > 1 && (
                <div className="hero-notice-carousel-dots">
                  {upcomingEvents.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`hero-notice-dot ${idx === currentNoticeIdx ? 'active' : ''}`}
                      onClick={() => setCurrentNoticeIdx(idx)}
                      aria-label={`Show announcement ${idx + 1}`}
                    />
                  ))}
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Community Statistics */}
        <div className="hero-stats-row">
          {COMMUNITY_STATS.map((stat, idx) => (
            <div key={idx} className="stat-pill-card">
              <span className="stat-pill-val">
                {stat.value}
              </span>

              <span className="stat-pill-label">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
