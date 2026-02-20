import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Pagination from '../components/Pagination';
import './Intro.css';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_BREAKPOINT = 1025;

const Intro = () => {
  const navigate = useNavigate();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= DESKTOP_BREAKPOINT : true
  );
  const scrollContainerRef = useRef(null);
  const scrollContentRef = useRef(null);
  const mainPanelRef = useRef(null);
  const experience1PanelRef = useRef(null);
  const experience2PanelRef = useRef(null);
  const experience3PanelRef = useRef(null);
  const experience4PanelRef = useRef(null);
  const technicalSkillsPanelRef = useRef(null);

  // Track viewport for horizontal vs vertical scroll (desktop = horizontal, mobile/tablet = vertical)
  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`);
    const handleChange = (e) => setIsDesktop(e.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  // Hide scrollbar on mobile/tablet Intro (apply as soon as we know we're in vertical mode)
  useEffect(() => {
    if (!isDesktop) {
      document.documentElement.classList.add('intro-mobile-vertical');
      return () => document.documentElement.classList.remove('intro-mobile-vertical');
    }
  }, [isDesktop]);

  useEffect(() => {
    if (!scrollContainerRef.current || !scrollContentRef.current) return;
    if (!isDesktop) {
      document.body.classList.add('intro-page');
      document.body.classList.add('intro-page-vertical');
      if (scrollContentRef.current) scrollContentRef.current.style.width = '100%';
      return () => {
        document.body.classList.remove('intro-page');
        document.body.classList.remove('intro-page-vertical');
      };
    }

    const container = scrollContainerRef.current;
    const content = scrollContentRef.current;
    const panels = [
      mainPanelRef.current,
      experience1PanelRef.current,
      experience2PanelRef.current,
      experience3PanelRef.current,
      experience4PanelRef.current,
      technicalSkillsPanelRef.current
    ].filter(Boolean);

    document.body.classList.add('intro-page');

    const getTotalWidth = () => {
      return panels.reduce((sum, panel) => {
        return sum + (panel ? panel.offsetWidth : window.innerWidth);
      }, 0);
    };

    let totalWidth = getTotalWidth();
    content.style.width = `${totalWidth}px`;

    const ctx = gsap.context(() => {
      const scrollDistance = totalWidth - window.innerWidth;

      const horizontalScroll = gsap.to(content, {
        x: -scrollDistance,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${scrollDistance}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      panels.forEach((panel) => {
        if (panel) {
          gsap.from(panel, {
            opacity: 0,
            x: 100,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'left right',
              end: 'left left',
              containerAnimation: horizontalScroll,
              scrub: 0.5,
            },
          });
        }
      });
    }, container);

    const handleResize = () => {
      totalWidth = getTotalWidth();
      content.style.width = `${totalWidth}px`;
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      document.body.classList.remove('intro-page');
      document.body.classList.remove('intro-page-vertical');
      window.removeEventListener('resize', handleResize);
      ctx.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [isDesktop]);

  const scrollToPortfolio = () => {
    navigate('/portfolio');
  };

  return (
    <section className="intro-section">
      <div className="intro-section-label">
        <span className="intro-slash">//</span> Intro
      </div>
      
      <div ref={scrollContainerRef} className={`intro-scroll-container${!isDesktop ? ' intro-scroll-container-vertical' : ''}`}>
        <div ref={scrollContentRef} className="intro-scroll-content">
          {/* Main Intro Content */}
          <div ref={mainPanelRef} className="intro-main-panel">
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

          {/* Professional Experience Section Title */}
          <div ref={experience1PanelRef} className="intro-panel">
            <h2 className="intro-panel-title">Professional Experience</h2>
            <div className="intro-experience-single">
              <div className="experience-header">
                <h3>Full-Stack Developer</h3>
                <span className="experience-company">King of CMS Consulting</span>
              </div>
              <span className="experience-period">February 2024 - Present</span>
              <ul className="experience-bullets">
                <li>Architected and deployed full-stack web applications using React, Node.js, and MongoDB, serving enterprise clients with scalable solutions</li>
                <li>Designed responsive user interfaces with modern frameworks (React, Angular, Vue.js) ensuring cross-browser compatibility and optimal user experience</li>
                <li>Implemented RESTful APIs and microservices architecture using Node.js and Express.js, improving system modularity and maintainability</li>
                <li>Integrated AI/ML models into applications to enhance functionality and deliver intelligent features for end users</li>
                <li>Collaborated with cross-functional teams using Agile methodologies to deliver projects on time and within scope</li>
              </ul>
            </div>
          </div>

          {/* Experience 2 */}
          <div ref={experience2PanelRef} className="intro-panel">
            <div className="intro-experience-single">
              <div className="experience-header">
                <h3>Full-Stack Developer</h3>
                <span className="experience-company">Figureshub Africa</span>
              </div>
              <span className="experience-period">February 2024 - Present</span>
              <ul className="experience-bullets">
                <li>Developed cross-platform mobile applications using Flutter and React Native, delivering native-like performance on iOS and Android</li>
                <li>Built robust backend systems with PHP Laravel and Django frameworks, managing complex database operations with MySQL and PostgreSQL</li>
                <li>Optimized application performance through code refactoring, database indexing, and implementing caching strategies</li>
                <li>Utilized Git version control and CI/CD pipelines for streamlined deployment to cloud platforms (AWS, Firebase, Vercel)</li>
              </ul>
            </div>
          </div>

          {/* Experience 3 */}
          <div ref={experience3PanelRef} className="intro-panel">
            <div className="intro-experience-single">
              <div className="experience-header">
                <h3>Full-Stack Developer</h3>
                <span className="experience-company">Kstudy</span>
              </div>
              <span className="experience-period">February 2024 - Present</span>
              <ul className="experience-bullets">
                <li>Engineered educational platform features including user authentication, content management, and real-time collaboration tools</li>
                <li>Managed NoSQL databases (MongoDB, Firebase Firestore) for efficient data storage and retrieval in high-traffic applications</li>
                <li>Conducted thorough testing and debugging to ensure code quality, security, and adherence to industry best practices</li>
              </ul>
            </div>
          </div>

          {/* Experience 4 */}
          <div ref={experience4PanelRef} className="intro-panel">
            <div className="intro-experience-single">
              <div className="experience-header">
                <h3>Brand Ambassador</h3>
                <span className="experience-company">Nigerian Breweries</span>
              </div>
              <span className="experience-period">March 2019 - July 2019</span>
            </div>
          </div>

          {/* Technical Skills & Stack Section */}
          <div ref={technicalSkillsPanelRef} className="intro-panel">
            <h2 className="intro-technical-skills-title">TECHNICAL SKILLS</h2>
            <div className="intro-technical-skills-grid">
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Programming Languages</h3>
                <p className="intro-tech-skills-text">JavaScript, TypeScript, Java, PHP, Dart, Python, Swift, Kotlin.</p>
              </div>
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Frontend Development</h3>
                <p className="intro-tech-skills-text">React, Angular, Vue.js, HTML5, CSS3, SASS/SCSS, Bootstrap, Tailwind CSS, Vite.</p>
              </div>
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Backend Development</h3>
                <p className="intro-tech-skills-text">Node.js, Express.js, Django, Laravel, RESTful APIs, Apache.</p>
              </div>
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Mobile Development</h3>
                <p className="intro-tech-skills-text">Flutter, React Native, Android (Java/Kotlin), iOS (Swift).</p>
              </div>
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Database Management</h3>
                <p className="intro-tech-skills-text">MySQL, PostgreSQL, MongoDB, Firebase Firestore, SQLite, Redis, Mongoose ORM.</p>
              </div>
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Cloud & DevOps</h3>
                <p className="intro-tech-skills-text">AWS, Google Cloud Platform, Firebase, Heroku, Netlify, Vercel, Git/GitHub, CI/CD Pipelines.</p>
              </div>
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Tools & Methodologies</h3>
                <p className="intro-tech-skills-text">VS Code, Android Studio, Agile/Scrum, Test-Driven Development, Figma, UI/UX Design.</p>
              </div>
              <div className="intro-tech-category">
                <h3 className="intro-tech-category-heading">• Specializations</h3>
                <p className="intro-tech-skills-text">Algorithms & Data Structures, System Architecture, API Integration, Performance Optimization, AI/ML Integration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Pagination */}
      <Pagination />
    </section>
  );
};

export default Intro;
