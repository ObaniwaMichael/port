import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Pagination.css';

const Pagination = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const pages = [
    { path: '/intro', number: '01', label: 'Intro' },
    { path: '/services', number: '02', label: 'Services' },
    { path: '/portfolio', number: '03', label: 'Portfolio' },
    { path: '/contact', number: '04', label: 'Contact' },
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="pagination">
      {!isHomePage && (
        <button
          onClick={() => navigate('/')}
          className="pagination-button pagination-home-button"
        >
          <span className="pagination-number">00</span>
          <span className="pagination-label">Home</span>
        </button>
      )}
      {pages.map((page) => (
        <button
          key={page.path}
          onClick={() => navigate(page.path)}
          className={`pagination-button ${isActive(page.path) ? 'active' : ''}`}
        >
          <span className="pagination-number">{page.number}</span>
          <span className="pagination-label">{page.label}</span>
        </button>
      ))}
      <a
        href="/Michael_Obaniwa_CV_Updated.pdf"
        download="Michael_Obaniwa_CV_Updated.pdf"
        className="pagination-button pagination-cv-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="pagination-number">CV</span>
        <span className="pagination-label">Download CV</span>
      </a>
    </div>
  );
};

export default Pagination;
