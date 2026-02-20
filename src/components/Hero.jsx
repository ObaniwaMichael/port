import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import DottedSurface from './DottedSurface';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const logoRef = useRef(null);
  const introRef = useRef(null);
  const fullstackRef = useRef(null);
  const developerRef = useRef(null);
  const heroImageRef = useRef(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    // Wait for refs to be ready
    if (!logoRef.current || !introRef.current || !fullstackRef.current || !developerRef.current) {
      return;
    }

    // Set initial states for text elements
    gsap.set([logoRef.current, introRef.current, fullstackRef.current, developerRef.current], {
      opacity: 1,
      visibility: 'visible'
    });

    // Set initial state for image if it exists
    if (heroImageRef.current) {
      gsap.set(heroImageRef.current, {
        opacity: 1,
        visibility: 'visible',
        display: 'block'
      });
    }

    // GSAP animations
    const tl = gsap.timeline({ delay: 0.5 });

    if (logoRef.current) {
      tl.from(logoRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: 'power3.out',
      });
    }

    if (introRef.current) {
      tl.from(
        introRef.current,
        {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.4'
      );
    }

    if (fullstackRef.current) {
      tl.from(
        fullstackRef.current,
        {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.5'
      );
    }

    if (developerRef.current) {
      tl.from(
        developerRef.current,
        {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.7'
      );
    }

    if (heroImageRef.current) {
      tl.from(
        heroImageRef.current,
        {
          opacity: 0,
          scale: 0.9,
          duration: 1.2,
          ease: 'power3.out',
        },
        '-=1'
      );
    }

    // Parallax effect on scroll
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      if (heroRef.current) {
        gsap.to(heroRef.current, {
          y: scrolled * 0.5,
          duration: 0.3,
          ease: 'power1.out',
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={heroRef} className="hero-section">
      <DottedSurface />
      <div className="hero-black-overlay" />
      <div className="hero-gradient-overlay" />
      
      {/* Navigation */}
      <nav className="hero-nav">
        <div className="hero-logo" ref={logoRef}>
          <span className="logo-text">Michael</span>
          <span className="logo-dot">.</span>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="hero-image-container">
        <img 
          ref={heroImageRef}
          src="/images/hero%20image.png" 
          alt="Michael Obaniwa" 
          className="hero-image"
          onError={(e) => {
            console.error('Hero image failed to load:', e.target.src);
            // Fallback if image doesn't exist
            e.target.style.display = 'none';
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <p ref={introRef} className="hero-intro">
        👋 Hi I am Michael Obaniwa, and I am a Freelance
        </p>
        <div className="hero-titles">
          <h1 ref={fullstackRef} className="hero-title-filled">
            Fullstack
          </h1>
          <h1 ref={developerRef} className="hero-title-outlined">
            Developer
          </h1>
        </div>
      </div>

      {/* Pagination / Section Dots */}
      <div className="hero-pagination">
        <button onClick={() => scrollToSection('intro')}>
          <span className="hero-page-number">01</span>
          <span className="hero-page-label">Intro</span>
        </button>
        <button onClick={() => scrollToSection('services')}>
          <span className="hero-page-number">02</span>
          <span className="hero-page-label">Services</span>
        </button>
        <button onClick={() => scrollToSection('portfolio')}>
          <span className="hero-page-number">03</span>
          <span className="hero-page-label">Portfolio</span>
        </button>
        <button onClick={() => scrollToSection('contact')}>
          <span className="hero-page-number">04</span>
          <span className="hero-page-label">Contact</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
