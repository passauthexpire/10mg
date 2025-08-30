export function rotateSlides(slides, offset) {
    const length = slides.length;
    // Create a rotated array using the offset
    return slides.map((_, i) => slides[(i + offset) % length]);
  }
  


  export const animateCounter = (start, end, duration, setCount) => {
    let startTime = null;

    const step = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentCount = Math.floor(progress * (end - start) + start);
      setCount(currentCount);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  import React, { useEffect, useState } from 'react';

export const ReusableOdometer = ({ startValue = 0, endValue, duration = 2000, label, className }) => {
  const [count, setCount] = useState(startValue);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentCount = Math.floor(progress * (endValue - startValue) + startValue);
      setCount(currentCount);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [endValue, startValue, duration]);

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <h2 className="text-lg font-semibold mb-2">{label}</h2>
      <div className="text-4xl font-bold text-neutral-800">
        {count.toLocaleString()} {/* Format number with commas */}
      </div>
    </div>
  );
};




export const FlipDigit = ({ digit }) => {
  const [previousDigit, setPreviousDigit] = useState(digit);

  useEffect(() => {
    setPreviousDigit(digit);
  }, [digit]);

  return (
    <div className="relative w-6 h-10 text-center">
      <div
        className={`absolute inset-0 transition-transform duration-300 ${
          previousDigit !== digit ? 'transform rotateX-180' : ''
        }`}
      >
        <div className="backface-hidden">{previousDigit}</div>
      </div>
      <div
        className={`absolute inset-0 transition-transform duration-300 ${
          previousDigit !== digit ? 'transform -rotateX-180' : ''
        }`}
      >
        <div className="backface-hidden">{digit}</div>
      </div>
    </div>
  );
};


