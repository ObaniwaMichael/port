import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Pagination from '../components/Pagination';
import { useFadeUpReveal } from '../hooks/useFadeUpReveal';
import './Services.css';

const Services = () => {
  const containerRef = useRef(null);
  useFadeUpReveal(containerRef, { extraSelectors: '.service-card-title, .service-card-description' });

  return (
    <section className="services-page">
      <div className="services-section-label">
        <span className="services-slash">//</span> Services
      </div>
      
      <div className="services-container" ref={containerRef}>
        {/* Header Section */}
        <div className="services-header-section">
          <h1 className="services-main-header">Full-Stack Developer & Mobile Developer</h1>
          <p className="services-description">
            I create custom web and mobile applications that blend creativity and functionality, 
            using modern technologies to craft unique digital experiences for each client. 
            With expertise spanning the entire development lifecycle, I deliver end-to-end solutions 
            that transform ideas into powerful, scalable applications. Whether you need a responsive web 
            platform, a native mobile app, or a comprehensive full-stack solution, I work closely with 
            clients to understand their vision and bring it to life with clean code, intuitive design, 
            and seamless user experiences.
          </p>
        </div>

        {/* Services Section */}
        <div className="services-offer-section">
          <h2 className="services-sub-header">Services I Offer</h2>
          <p className="services-body-text">
            I provide comprehensive development solutions across web and mobile platforms, 
            delivering scalable and efficient applications tailored to your business needs.
          </p>

          {/* Service Cards */}
          <div className="services-cards-grid">
            <div className="service-card">
              <div className="service-card-image">
                <img src="/Images/full stack.jpg" alt="Full Stack Development" className="service-card-img" />
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">Full Stack Devt</h3>
                <p className="service-card-description">
                  End-to-end development solutions covering both frontend and backend technologies, 
                  ensuring seamless integration and optimal performance across your entire application stack.
                </p>
                <Link to="/portfolio#full-stack" className="service-card-button">VIEW PROJECTS</Link>
              </div>
            </div>

            <div className="service-card">
              <div className="service-card-image">
                <img src="/Images/Web devt.jpg" alt="Web Development" className="service-card-img" />
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">Web Devt</h3>
                <p className="service-card-description">
                  Responsive and interactive web applications built with modern frameworks, 
                  delivering exceptional user experiences and cross-browser compatibility.
                </p>
                <Link to="/portfolio#web-dev" className="service-card-button">VIEW PROJECTS</Link>
              </div>
            </div>

            <div className="service-card">
              <div className="service-card-image">
                <img src="/Images/mobile app.jpg" alt="Mobile Development" className="service-card-img" />
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">Mobile Devt</h3>
                <p className="service-card-description">
                  Native and cross-platform mobile applications for iOS and Android, 
                  leveraging cutting-edge tools to create performant and user-friendly mobile experiences.
                </p>
                <Link to="/portfolio#mobile-dev" className="service-card-button">VIEW PROJECTS</Link>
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

export default Services;
