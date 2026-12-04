import React, { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Workflow from './components/Workflow';
import FocusAreas from './components/FocusAreas';
import OpenSourceDay from './components/OpenSourceDay';
import NoticeBoard from './components/NoticeBoard';
import Leadership from './components/Leadership';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NotFound from './components/NotFound';
import RegistrationForm from './components/RegistrationForm';
import ScrollProgressBar from './components/ScrollProgressBar';
import BackToTop from './components/BackToTop';

import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('stic_theme');
      if (saved) return saved;
      return 'dark';
    } catch {
      return 'dark';
    }
  });

  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname
  );

  // Initialize scroll reveal animations
  useScrollReveal();

  // Restore Home page scroll animations after returning from registration
  useEffect(() => {
    if (
      currentPath === '/' ||
      currentPath === '' ||
      currentPath === '/index.html'
    ) {
      const timer = setTimeout(() => {
        window.dispatchEvent(new Event('scroll'));
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [currentPath]);

  // Apply the selected theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    try {
      localStorage.setItem('stic_theme', theme);
    } catch {
      // Local storage may be unavailable
    }
  }, [theme]);

  // Listen for browser navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Navigate to Home without a full-page reload
  const handleNavigateHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }

    setCurrentPath('/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const isRegistration = currentPath === '/register';

  const is404 =
    !isRegistration &&
    currentPath !== '/' &&
    currentPath !== '' &&
    currentPath !== '/index.html';

  return (
    <div className="app-layout">
      {/* Accessibility: Skip to Main Content */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Ambient Video Background */}
      <div className="site-video-bg-container" aria-hidden="true">
        <video
          className="site-video-bg"
          autoPlay
          loop
          muted
          playsInline
        >
          <source
            src="/assets/background.mp4"
            type="video/mp4"
          />

          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4"
            type="video/mp4"
          />
        </video>

        <div className="site-video-bg-overlay" />
      </div>

      {/* Reading Progress Indicator */}
      <ScrollProgressBar />

      {/* Navigation Bar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onHome={handleNavigateHome}
      />

      {/* Main Page Content */}
      <main id="main-content">
        {isRegistration ? (
          <RegistrationForm />
        ) : is404 ? (
          <NotFound onNavigateHome={handleNavigateHome} />
        ) : (
          <>
            <Hero />
            <About />
            <Workflow />
            <FocusAreas />
            <OpenSourceDay />
            <NoticeBoard />
            <Leadership />
            <Contact />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  );
}
