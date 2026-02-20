import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Pagination from '../components/Pagination';
import { useFadeUpReveal } from '../hooks/useFadeUpReveal';
import { portfolioProjects } from '../data/portfolioProjects';
import './CaseStudy.css';

const CaseStudy = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  useFadeUpReveal(containerRef, {
    extraSelectors: '.case-study-page-title, .case-study-page-meta, .case-study-page-section-title, .case-study-page-text, .case-study-page-list li',
  });

  const project = portfolioProjects.find((p) => p.slug === slug);

  if (!project || !project.caseStudy) {
    return (
      <section className="case-study-page">
        <div className="case-study-container">
          <p>Case study not found.</p>
          <button type="button" className="case-study-back-btn" onClick={() => navigate('/portfolio')}>
            Back to Portfolio
          </button>
        </div>
        <Pagination />
      </section>
    );
  }

  const { caseStudy } = project;

  return (
    <section className="case-study-page">
      <div className="case-study-container" ref={containerRef}>
        <button
          type="button"
          className="case-study-back-btn"
          onClick={() => navigate('/portfolio')}
        >
          ← Back to Portfolio
        </button>

        <header className="case-study-page-header">
          <h1 className="case-study-page-title">{project.title}</h1>
          <p className="case-study-page-meta">{project.client} · {project.duration}</p>
        </header>

        <div className="case-study-page-body">
          <section className="case-study-page-section">
            <h2 className="case-study-page-section-title">The Challenge</h2>
            <p className="case-study-page-text">{caseStudy.challenge}</p>
          </section>

          <section className="case-study-page-section">
            <h2 className="case-study-page-section-title">My Role & Approach</h2>
            <ul className="case-study-page-list">
              {caseStudy.role.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-study-page-section">
            <h2 className="case-study-page-section-title">Technical Implementation</h2>
            <ul className="case-study-page-list">
              {caseStudy.technical.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-study-page-section">
            <h2 className="case-study-page-section-title">Results & Impact</h2>
            <ul className="case-study-page-list">
              {caseStudy.results.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <Pagination />
    </section>
  );
};

export default CaseStudy;
