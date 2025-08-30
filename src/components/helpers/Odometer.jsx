// import React, { useEffect, useState } from 'react';
// import { FlipDigit } from './rotateSlides';

// const Odometer = ({ startValue = 0, endValue, duration = 2000 }) => {
//   const [currentValue, setCurrentValue] = useState(startValue);

//   useEffect(() => {
//     let startTimestamp = null;
//     const step = (timestamp) => {
//       if (!startTimestamp) startTimestamp = timestamp;
//       const progress = Math.min((timestamp - startTimestamp) / duration, 1);
//       const newValue = Math.floor(progress * (endValue - startValue) + startValue);
//       setCurrentValue(newValue);
//       if (progress < 1) {
//         requestAnimationFrame(step);
//       }
//     };
//     requestAnimationFrame(step);
//   }, [startValue, endValue, duration]);

//   // Split the current value into individual digits
//   const digits = currentValue.toString().split('').map(Number);

//   return (
//     <div className="flex space-x-1">
//       {digits.map((digit, index) => (
//         <FlipDigit key={index} digit={digit} />
//       ))}
//     </div>
//   );
// };

// export default Odometer;


import React, { useState } from "react";
import CountUp from "react-countup";
import ScrollTrigger from "react-scroll-trigger";

const NumberCounter = ({ img, num, title }) => {
  const [counter, setCounter] = useState(false);

  return (
    <ScrollTrigger
      onEnter={() => setCounter(true)}
      onExit={() => setCounter(false)}
    >
      <div className="flex flex-col items-start gap-8">
        <div className="flex flex-col items-start gap-8">
          <div
            className="flex justify-center items-center bg-[#E6F3FE]
            w-[40px] h-[40px] rounded-full"
          >
            <img src={img} alt="Bottle Pills" className="w-[20px]" />
          </div>
          <div>
            <h1 className="text-4xl text-primary-300">
              {counter && <CountUp start={0} end={num} duration={5} />}+
            </h1>
            <p className="text-[14px] font-ibmPlexSans text-primary-300">{title}</p>
          </div>
        </div>
      </div>
    </ScrollTrigger>
  );
};

export default NumberCounter;