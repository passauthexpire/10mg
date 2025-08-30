// import React, { useState, useEffect, useRef } from "react";
// import img1 from "../../assets/images/image 38 rp.png";
// import img2 from "../../assets/images/computer.png";
// import img3 from "../../assets/images/image 40 clock.png";
// import img4 from "../../assets/images/image 41 drip.png";
// import img5 from "../../assets/images/drug icon.png";
// import img6 from "../../assets/images/hopital icon 2.png";
// import { animateCounter } from "../helpers/rotateSlides";
// import { MdLocalHospital } from "react-icons/md";

// const AnimationCounter = () => {
//   // States for counter
//   const [LendersCount, setLendersCount] = useState(0);
//   const [healthtechvendorsCount, setHealthtechvendorsCount] = useState(0);
//   const [experienceCount, setExperienceCount] = useState(0);
//   const [patientsCount, setPatientsCount] = useState(0);
//   const [pharmaciesCount, setPharmaciesCount] = useState(0);
//   const [hospitalCount, setHospitalCount] = useState(0);
//   const [isInView, setIsInView] = useState(false);

//   const counterRef = useRef(null);

//   // Function to start the counter animation
//   const startCounters = () => {
//     animateCounter(0, 4, 2000, setLendersCount);
//     animateCounter(0, 2, 2000, setHealthtechvendorsCount);
//     animateCounter(0, 20, 2000, setExperienceCount);
//     animateCounter(0, 173000, 2000, setPatientsCount);
//     animateCounter(0, 2125, 2000, setPharmaciesCount);
//     animateCounter(0, 2850, 2000, setHospitalCount);
//   };

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setIsInView(true);
//           } else {
//             setIsInView(false);
//             setLendersCount(0); // Reset the counters when out of view
//             setHealthtechvendorsCount(0);
//             setExperienceCount(0);
//             setPatientsCount(0);
//             setPharmaciesCount(0);
//             setHospitalCount(0);
//           }
//         });
//       },
//       { threshold: 0.5 } // Start the counter when 50% of the element is in view
//     );

//     if (counterRef.current) {
//       observer.observe(counterRef.current);
//     }

//     return () => {
//       if (counterRef.current) {
//         observer.unobserve(counterRef.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (isInView) {
//       startCounters();
//     }
//   }, [isInView]);

//   return (
//     <div ref={counterRef} className="container w-full mx-auto my-4">
//       <div className="pb-16">
//         <h3 className="text-primary-300 text-center px-2 lg:px-32 2xl:px-[260px] font-k2d font-semibold text-sm sm:text-xl md:text-2xl ">
//           With our AI code trees, thousands of healthcare providers can access
//           single-digit loans without collaterals.
//         </h3>
//       </div>
//       <div className="w-full lg:w-[1044.02px] h-auto lg:h-[444.11px] mx-auto grid grid-cols-2 gap-8 md:gap-0 md:grid-cols-3">
//         {/* First Counter */}
//         <div className="w-full flex flex-col items-center space-y-2 md:pb-3 lg:pb-0">
//           <div
//             className="flex justify-center items-center bg-[#E6F3FE]
//             w-16 h-16 rounded-lg animate-pulseBg"
//           >
//             <img src={img1} alt="Lenders" className="w-10 h-10 " />
//           </div>
//           <h2 className="text-neutral-800 text-2xl font-bold">
//             {LendersCount}
//           </h2>
//           <h3 className="text-lg text-neutral-600 text-center">Lenders</h3>
//         </div>

//         {/* Second Counter */}
//         <div className="w-full flex flex-col items-center space-y-2 md:border-x-8 border-neutral-200/70 md:pb-3 lg:pb-0">
//           <div
//             className="flex justify-center items-center bg-[#E6F3FE]
//             w-16 h-16 rounded-lg animate-pulseBg"
//           >
//             <img src={img2} alt="Healthtech vendor" className="w-10 h-10 " />
//           </div>
//           <h2 className="text-neutral-800 text-2xl font-bold">
//             {healthtechvendorsCount}
//           </h2>
//           <h3 className="text-lg text-neutral-600 text-center">
//             Healthtech vendor
//           </h3>
//         </div>

//         {/* Third Counter */}
//         <div className="w-full flex flex-col items-center space-y-2 md:pb-3 lg:pb-0">
//           <div
//             className="flex justify-center items-center bg-[#E6F3FE]
//             w-16 h-16 rounded-lg animate-pulseBg"
//           >
//             <img src={img3} alt="Experience" className="w-10 h-10 " />
//           </div>
//           <h2 className="text-neutral-800 text-2xl font-bold">
//             {experienceCount}+
//           </h2>
//           <p className="text-lg text-neutral-600 text-center">
//             Years of Experience
//           </p>
//         </div>

//         {/* Fourth Counter */}
//         <div className="w-full flex flex-col items-center space-y-2 md:pt-8 md:border-t-8 border-neutral-200/70">
//           <div
//             className="flex justify-center items-center bg-[#E6F3FE]
//             w-16 h-16 rounded-lg animate-pulseBg"
//           >
//             <img src={img4} alt="Patients" className="w-10 h-10 " />
//           </div>
//           <h2 className="text-neutral-800 text-2xl font-bold">
//             {patientsCount}
//           </h2>
//           <p className="text-lg text-neutral-600 text-center">Patients/month</p>
//         </div>

//         {/* Fifth Counter */}
//         <div className="w-full flex flex-col items-center space-y-2 md:pt-8 md:border-x-8 md:border-t-8 border-neutral-200/70">
//           <div
//             className="flex justify-center items-center bg-[#E6F3FE]
//             w-16 h-16 rounded-lg animate-pulseBg"
//           >
//             <img src={img5} alt="Pharmacies" className="w-10 h-10 " />
//           </div>
//           <h2 className="text-neutral-800 text-2xl font-bold">
//             {pharmaciesCount}
//           </h2>
//           <p className="text-lg text-neutral-600 text-center">Pharmacies</p>
//         </div>

//         {/* Sixth Counter */}
//         <div className="w-full flex flex-col items-center space-y-2 md:pt-8 md:border-t-8 border-neutral-200/70">
//           {/* <div
//             className="flex justify-center items-center bg-[#E6F3FE]
//             w-16 h-16 rounded-lg text-primary-300"
//           >
//             <MdLocalHospital className="w-10 h-10" />
//           </div> */}
//           <div className="flex justify-center items-center bg-[#E6F3FE] w-16 h-16 rounded-lg text-primary-300 animate-pulseBg">
//             <MdLocalHospital className="w-10 h-10" />
//           </div>

//           <h2 className="text-neutral-800 text-2xl font-bold">
//             {hospitalCount}
//           </h2>
//           <p className="text-lg text-neutral-600 text-center">Hospitals</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnimationCounter;


import React, { useState, useEffect, useRef } from "react";
import img1 from "../../assets/images/image 38 rp.png";
import img2 from "../../assets/images/computer.png";
import img3 from "../../assets/images/image 40 clock.png";
import img4 from "../../assets/images/image 41 drip.png";
import img5 from "../../assets/images/drug icon.png";
import img6 from "../../assets/images/hopital icon 2.png";
import { animateCounter } from "../helpers/rotateSlides";
import { MdLocalHospital } from "react-icons/md";
import { useTranslation } from "react-i18next"; // Import the useTranslation hook

const AnimationCounter = () => {
  const { t } = useTranslation(); // Initialize useTranslation hook

  // States for counter
  const [LendersCount, setLendersCount] = useState(0);
  const [healthtechvendorsCount, setHealthtechvendorsCount] = useState(0);
  const [experienceCount, setExperienceCount] = useState(0);
  const [patientsCount, setPatientsCount] = useState(0);
  const [pharmaciesCount, setPharmaciesCount] = useState(0);
  const [hospitalCount, setHospitalCount] = useState(0);
  const [isInView, setIsInView] = useState(false);

  const counterRef = useRef(null);

  // Function to start the counter animation
  const startCounters = () => {
    animateCounter(0, 4, 2000, setLendersCount);
    animateCounter(0, 2, 2000, setHealthtechvendorsCount);
    animateCounter(0, 20, 2000, setExperienceCount);
    animateCounter(0, 173000, 2000, setPatientsCount);
    animateCounter(0, 2125, 2000, setPharmaciesCount);
    animateCounter(0, 2850, 2000, setHospitalCount);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
          } else {
            setIsInView(false);
            setLendersCount(0); // Reset the counters when out of view
            setHealthtechvendorsCount(0);
            setExperienceCount(0);
            setPatientsCount(0);
            setPharmaciesCount(0);
            setHospitalCount(0);
          }
        });
      },
      { threshold: 0.5 } // Start the counter when 50% of the element is in view
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isInView) {
      startCounters();
    }
  }, [isInView]);

  return (
    <div ref={counterRef} className="container w-full mx-auto my-4">
      <div className="pb-16">
        <h3 className="text-primary-300 text-center px-2 lg:px-32 2xl:px-[260px] font-k2d font-semibold text-sm sm:text-xl md:text-2xl ">
          {t('animationCounter.heading')} {/* Translate the heading */}
        </h3>
      </div>
      <div className="w-full lg:w-[1044.02px] h-auto lg:h-[444.11px] mx-auto grid grid-cols-2 gap-8 md:gap-0 md:grid-cols-3">
        {/* First Counter */}
        <div className="w-full flex flex-col items-center space-y-2 md:pb-3 lg:pb-0">
          <div className="flex justify-center items-center bg-[#E6F3FE] w-16 h-16 rounded-lg animate-pulseBg">
            <img src={img1} alt="Lenders" className="w-10 h-10 " />
          </div>
          <h2 className="text-neutral-800 text-2xl font-bold">
            {LendersCount}
          </h2>
          <h3 className="text-lg text-neutral-600 text-center">
            {t('animationCounter.lenders')} {/* Translate "Lenders" */}
          </h3>
        </div>

        {/* Second Counter */}
        <div className="w-full flex flex-col items-center space-y-2 md:border-x-8 border-neutral-200/70 md:pb-3 lg:pb-0">
          <div className="flex justify-center items-center bg-[#E6F3FE] w-16 h-16 rounded-lg animate-pulseBg">
            <img src={img2} alt="Healthtech vendor" className="w-10 h-10 " />
          </div>
          <h2 className="text-neutral-800 text-2xl font-bold">
            {healthtechvendorsCount}
          </h2>
          <h3 className="text-lg text-neutral-600 text-center">
            {t('animationCounter.healthtechVendor')} {/* Translate "Healthtech vendor" */}
          </h3>
        </div>

        {/* Third Counter */}
        <div className="w-full flex flex-col items-center space-y-2 md:pb-3 lg:pb-0">
          <div className="flex justify-center items-center bg-[#E6F3FE] w-16 h-16 rounded-lg animate-pulseBg">
            <img src={img3} alt="Experience" className="w-10 h-10 " />
          </div>
          <h2 className="text-neutral-800 text-2xl font-bold">
            {experienceCount}+
          </h2>
          <p className="text-lg text-neutral-600 text-center">
            {t('animationCounter.experience')} {/* Translate "Years of Experience" */}
          </p>
        </div>

        {/* Fourth Counter */}
        <div className="w-full flex flex-col items-center space-y-2 md:pt-8 md:border-t-8 border-neutral-200/70">
          <div className="flex justify-center items-center bg-[#E6F3FE] w-16 h-16 rounded-lg animate-pulseBg">
            <img src={img4} alt="Patients" className="w-10 h-10 " />
          </div>
          <h2 className="text-neutral-800 text-2xl font-bold">
            {patientsCount}
          </h2>
          <p className="text-lg text-neutral-600 text-center">
            {t('animationCounter.patients')} {/* Translate "Patients/month" */}
          </p>
        </div>

        {/* Fifth Counter */}
        <div className="w-full flex flex-col items-center space-y-2 md:pt-8 md:border-x-8 md:border-t-8 border-neutral-200/70">
          <div className="flex justify-center items-center bg-[#E6F3FE] w-16 h-16 rounded-lg animate-pulseBg">
            <img src={img5} alt="Pharmacies" className="w-10 h-10 " />
          </div>
          <h2 className="text-neutral-800 text-2xl font-bold">
            {pharmaciesCount}
          </h2>
          <p className="text-lg text-neutral-600 text-center">
            {t('animationCounter.pharmacies')} {/* Translate "Pharmacies" */}
          </p>
        </div>

        {/* Sixth Counter */}
        <div className="w-full flex flex-col items-center space-y-2 md:pt-8 md:border-t-8 border-neutral-200/70">
          <div className="flex justify-center items-center bg-[#E6F3FE] w-16 h-16 rounded-lg text-primary-300 animate-pulseBg">
            <MdLocalHospital className="w-10 h-10" />
          </div>
          <h2 className="text-neutral-800 text-2xl font-bold">
            {hospitalCount}
          </h2>
          <p className="text-lg text-neutral-600 text-center">
            {t('animationCounter.hospitals')} {/* Translate "Hospitals" */}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnimationCounter;
