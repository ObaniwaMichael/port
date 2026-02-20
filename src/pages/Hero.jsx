import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import DottedSurface from '../components/DottedSurface';
import Pagination from '../components/Pagination';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const logoRef = useRef(null);
  const introRef = useRef(null);
  const fullstackRef = useRef(null);
  const developerRef = useRef(null);
  const heroImageRef = useRef(null);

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
  }, []);

  return (
    <section ref={heroRef} className="hero-section">
      <DottedSurface />
      <div className="hero-black-overlay" />
      <div className="hero-gradient-overlay" />
      
      {/* Navigation */}
      <nav className="hero-nav">
        <div className="hero-logo" ref={logoRef} onClick={() => navigate('/')}>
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

      {/* Pagination */}
      <Pagination />
    </section>
  );
};

export default Hero;
