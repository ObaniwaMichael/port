import React, { useState, useRef } from 'react';
import Pagination from '../components/Pagination';
import { useFadeUpReveal } from '../hooks/useFadeUpReveal';
import './Contact.css';

const Contact = () => {
  const containerRef = useRef(null);
  useFadeUpReveal(containerRef, {
    extraSelectors: '.contact-section-label, .contact-title, .contact-detail-item, .contact-detail-label, .form-label',
  });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    service: '',
    email: '',
    newsletter: false,
    projectDescription: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <section className="contact-page">
      <div className="contact-container" ref={containerRef}>
        <div className="contact-section-label">
          <span className="contact-slash">//</span> Contact
        </div>
        <div className="contact-layout">
          {/* Left Column - Contact Information */}
          <div className="contact-info-column">
            <h1 className="contact-title">Contact me</h1>
            <div className="contact-details">
              <p className="contact-detail-item">Manhattan, New York</p>
              <p className="contact-detail-item">2023</p>
              <p className="contact-detail-label">Office hours:</p>
              <p className="contact-detail-item">Monday - Friday</p>
              <p className="contact-detail-item">11 AM - 2 PM</p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="contact-form-column">
            <form className="contact-form" onSubmit={handleSubmit}>
              {/* Name Fields */}
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">
                  Name (required)
                </label>
                <div className="name-fields">
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              {/* Service Dropdown */}
              <div className="form-group">
                <label htmlFor="service" className="form-label">
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="form-input form-select"
                >
                  <option value="">Select a service</option>
                  <option value="full-stack">Full Stack Development</option>
                  <option value="web">Web Development</option>
                  <option value="mobile">Mobile Development</option>
                </select>
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email (required)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email (required)"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              {/* Newsletter Checkbox */}
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleChange}
                    className="form-checkbox"
                  />
                  <span>Sign-up for news and updates</span>
                </label>
              </div>

              {/* Project Description */}
              <div className="form-group">
                <label htmlFor="projectDescription" className="form-label">
                  Project description
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  placeholder="Tell us about your project..."
                  value={formData.projectDescription}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  rows="5"
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="form-submit-button">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <Pagination />
    </section>
  );
};

export default Contact;
