import React from 'react';
import './Intro.css';

const Intro = () => {
  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="intro" className="intro-section">
      <div className="intro-section-label">
        <span className="intro-slash">//</span> Intro
      </div>
      
      <div className="intro-scroll-container">
        <div className="intro-scroll-content">
          {/* Main Intro Content */}
          <div className="intro-main-panel">
            <div className="intro-main-text">
              <p>
                I&apos;m a versatile <span className="intro-highlight">developer</span> who
                {' '}<span className="intro-highlight">partners with founders</span> to turn ideas into{' '}
                <span className="intro-highlight">real products.</span> I focus on clear
                interfaces, sharp decisions, and fast execution.
              </p>
            </div>
            <div className="intro-sub-text">
              <p>
                Bringing your vision to life quickly and efficiently—whether it&apos;s web
                apps, APIs, or full-stack platforms—I&apos;ve got it covered, delivering
                smooth and effective solutions from start to finish.
              </p>
              <button className="intro-button" onClick={scrollToPortfolio}>
                See my Work
              </button>
            </div>
          </div>

          {/* Work Experience Section */}
          <div className="intro-panel">
            <h2 className="intro-panel-title">Work Experience</h2>
            <div className="intro-experience-list">
              <div className="intro-experience-item">
                <div className="experience-header">
                  <h3>Full Stack Developer</h3>
                  <span className="experience-period">2022 - Present</span>
                </div>
                <p className="experience-company">Freelance</p>
                <p className="experience-description">
                  Building scalable web applications and APIs for startups and established businesses.
                  Specializing in React, Node.js, and cloud infrastructure.
                </p>
              </div>
              <div className="intro-experience-item">
                <div className="experience-header">
                  <h3>Frontend Developer</h3>
                  <span className="experience-period">2020 - 2022</span>
                </div>
                <p className="experience-company">Tech Company</p>
                <p className="experience-description">
                  Developed responsive user interfaces and collaborated with design teams
                  to implement pixel-perfect designs using modern JavaScript frameworks.
                </p>
              </div>
              <div className="intro-experience-item">
                <div className="experience-header">
                  <h3>Backend Developer</h3>
                  <span className="experience-period">2019 - 2020</span>
                </div>
                <p className="experience-company">Startup Inc</p>
                <p className="experience-description">
                  Designed and implemented RESTful APIs, database schemas, and server infrastructure
                  to support high-traffic applications.
                </p>
              </div>
            </div>
          </div>

          {/* Tech Stacks Section */}
          <div className="intro-panel">
            <h2 className="intro-panel-title">Tech Stacks</h2>
            <div className="intro-stacks-grid">
              <div className="intro-stack-category">
                <h3>Frontend</h3>
                <ul className="intro-stack-list">
                  <li>React</li>
                  <li>Next.js</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>GSAP</li>
                  <li>Three.js</li>
                </ul>
              </div>
              <div className="intro-stack-category">
                <h3>Backend</h3>
                <ul className="intro-stack-list">
                  <li>Node.js</li>
                  <li>Express</li>
                  <li>Python</li>
                  <li>Django</li>
                  <li>PostgreSQL</li>
                  <li>MongoDB</li>
                </ul>
              </div>
              <div className="intro-stack-category">
                <h3>Tools & DevOps</h3>
                <ul className="intro-stack-list">
                  <li>Git</li>
                  <li>Docker</li>
                  <li>AWS</li>
                  <li>Vercel</li>
                  <li>CI/CD</li>
                  <li>Linux</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;

