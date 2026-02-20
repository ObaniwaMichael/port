import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Pagination from '../components/Pagination';
import { useFadeUpReveal } from '../hooks/useFadeUpReveal';
import { fullStackProjects, webDevProjects, mobileDevProjects } from '../data/portfolioProjects';
import './Portfolio.css';

const PORTFOLIO_SECTION_IDS = {
  fullStack: 'full-stack',
  webDev: 'web-dev',
  mobileDev: 'mobile-dev',
};

const Portfolio = () => {
  const containerRef = useRef(null);
  const location = useLocation();
  useFadeUpReveal(containerRef, {
    extraSelectors: '.portfolio-section-label, .portfolio-framed-title',
  });

  const [fullStackIndex, setFullStackIndex] = useState(0);
  const [webDevIndex, setWebDevIndex] = useState(0);
  const [mobileDevIndex, setMobileDevIndex] = useState(0);
  const navigate = useNavigate();

  // Scroll to section when navigating from Services with hash (e.g. /portfolio#web-dev)
  useEffect(() => {
    const hash = location.hash?.replace('#', '');
    if (!hash) return;
    const scrollToSection = () => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const timeoutId = setTimeout(scrollToSection, 150);
    return () => clearTimeout(timeoutId);
  }, [location.pathname, location.hash]);

  const currentFullStackProject = fullStackProjects[fullStackIndex];
  const currentWebDevProject = webDevProjects[webDevIndex];
  const currentMobileDevProject = mobileDevProjects[mobileDevIndex];

  useEffect(() => {
    // Inject font-face rule to avoid CSS-loader processing
    const style = document.createElement('style');
    style.textContent = `
      @font-face {
        font-family: 'HelveticaNeueLTProBdOu';
        src: url('/Fonts/HelveticaNeueLTProBdOu.otf') format('opentype');
        font-weight: 700;
        font-style: normal;
        font-display: swap;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Auto-switch projects every 10 seconds for each section
  useEffect(() => {
    const interval = setInterval(() => {
      setFullStackIndex((prevIndex) => (prevIndex + 1) % fullStackProjects.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [fullStackProjects.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWebDevIndex((prevIndex) => (prevIndex + 1) % webDevProjects.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [webDevProjects.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMobileDevIndex((prevIndex) => (prevIndex + 1) % mobileDevProjects.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [mobileDevProjects.length]);

  // Navigation handlers for Full Stack
  const handleFullStackPrevious = () => {
    setFullStackIndex((prevIndex) => 
      prevIndex === 0 ? fullStackProjects.length - 1 : prevIndex - 1
    );
  };

  const handleFullStackNext = () => {
    setFullStackIndex((prevIndex) => (prevIndex + 1) % fullStackProjects.length);
  };

  // Navigation handlers for Web Dev
  const handleWebDevPrevious = () => {
    setWebDevIndex((prevIndex) => 
      prevIndex === 0 ? webDevProjects.length - 1 : prevIndex - 1
    );
  };

  const handleWebDevNext = () => {
    setWebDevIndex((prevIndex) => (prevIndex + 1) % webDevProjects.length);
  };

  // Navigation handlers for Mobile Dev
  const handleMobileDevPrevious = () => {
    setMobileDevIndex((prevIndex) => 
      prevIndex === 0 ? mobileDevProjects.length - 1 : prevIndex - 1
    );
  };

  const handleMobileDevNext = () => {
    setMobileDevIndex((prevIndex) => (prevIndex + 1) % mobileDevProjects.length);
  };

  // Reusable Project Section Component
  const ProjectSection = ({ 
    sectionId,
    title, 
    description, 
    projects, 
    currentIndex, 
    onPrevious, 
    onNext 
  }) => {
    const currentProject = projects[currentIndex];
    
    return (
      <div id={sectionId} className="portfolio-section">
        <h2 className="portfolio-sub-header">{title}</h2>
        <p className="portfolio-section-description">{description}</p>
        
        {/* Arrow Navigation - under subheading and body */}
        <div className="portfolio-arrow-navigation portfolio-arrow-navigation-top">
          <button 
            className="portfolio-arrow-btn portfolio-arrow-left" 
            aria-label="Previous project"
            onClick={onPrevious}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            className="portfolio-arrow-btn portfolio-arrow-right" 
            aria-label="Next project"
            onClick={onNext}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        {/* Content Block */}
        <div className="portfolio-content-block">
          <div className="portfolio-block-number">{currentProject.number}</div>
          <div key={currentIndex} className="portfolio-block-content portfolio-project-content">
            <div className="portfolio-left-content">
              <h3 className="portfolio-project-heading">{currentProject.title}</h3>
              <p className="portfolio-project-description">
                {currentProject.description}
              </p>
              <div className="portfolio-tech-stacks">
                {currentProject.techStack.map((tech, index) => (
                  <span key={index} className="portfolio-tech-tag">{tech}</span>
                ))}
              </div>
              <button className="portfolio-case-study-btn" onClick={() => navigate(`/portfolio/${currentProject.slug}`)}>View Case Study</button>
            </div>
            <div className="portfolio-right-content">
              <div className="portfolio-framed-box">
                <h4 className="portfolio-framed-title">Preview Image</h4>
                <div className="portfolio-image-container">
                  {/* Image will be added here */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="portfolio-page">
      <div className="portfolio-container" ref={containerRef}>
        <div className="portfolio-section-label">
          <span className="portfolio-slash">//</span> Portfolio
        </div>
        <h1 className="portfolio-title">Projects</h1>
        
        {/* Full Stack Development Projects Section */}
        <ProjectSection
          sectionId={PORTFOLIO_SECTION_IDS.fullStack}
          title="Full Stack Development Projects"
          description="A collection of comprehensive web applications showcasing end-to-end development expertise, from frontend interfaces to backend infrastructure and database management."
          projects={fullStackProjects}
          currentIndex={fullStackIndex}
          onPrevious={handleFullStackPrevious}
          onNext={handleFullStackNext}
        />

        {/* Web Development Projects Section */}
        <ProjectSection
          sectionId={PORTFOLIO_SECTION_IDS.webDev}
          title="Web Development Projects"
          description="Modern web applications and websites built with cutting-edge frontend technologies, focusing on responsive design, performance optimization, and exceptional user experiences."
          projects={webDevProjects}
          currentIndex={webDevIndex}
          onPrevious={handleWebDevPrevious}
          onNext={handleWebDevNext}
        />

        {/* Mobile Development Projects Section */}
        <ProjectSection
          sectionId={PORTFOLIO_SECTION_IDS.mobileDev}
          title="Mobile Development Projects"
          description="Cross-platform mobile applications for iOS and Android, delivering native-like performance and seamless user experiences across different devices and platforms."
          projects={mobileDevProjects}
          currentIndex={mobileDevIndex}
          onPrevious={handleMobileDevPrevious}
          onNext={handleMobileDevNext}
        />
      </div>

      {/* Pagination */}
      <Pagination />
    </section>
  );
};

export default Portfolio;
