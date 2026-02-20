import React, { useEffect, useState, useRef } from 'react';
import './Loader.css';

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const counterRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    let currentProgress = 0;
    const duration = 2000; // 2 seconds
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      currentProgress = Math.min(100, (elapsed / duration) * 100);
      
      setProgress(Math.floor(currentProgress));
      
      if (counterRef.current) {
        counterRef.current.textContent = `${Math.floor(currentProgress)}%`;
      }
      
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${currentProgress}%`;
      }

      if (currentProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Small delay before calling onComplete
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 300);
      }
    };

    updateProgress();
  }, [onComplete]);

  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="counter" ref={counterRef}>0%</div>
        <div className="progress-bar-container">
          <div className="progress-bar" ref={progressBarRef}></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
