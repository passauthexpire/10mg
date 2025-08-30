// import React, { useState, useEffect } from 'react';
// import Risk1 from '../../assets/images/home-img_11.png';
// import Risk2 from '../../assets/images/home-img_13.png';
// import Toggle from '../helpers/Toggle'; 

// const Risks = () => {
//   const risks = [ 
//     {
//       title: "benefitDb.title1", 
//       image: Risk1,
//       altText: "Risk Image 1",
//       heading: "benefitDb.heading1",
//       description: "benefitDb.description1"
//     },
//     {
//       title: "benefitDb.title2",
//       image: Risk2,
//       altText: "Risk Image 2",
//       heading: "benefitDb.heading2",
//       description: "benefitDb.description2"
//     }
//   ];
  

//   // State to track the current active risk
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Function to handle manual toggle
//   const toggleRisk = () => {
//     setActiveIndex((prevIndex) => (prevIndex + 1) % risks.length);
//   };

//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       setActiveIndex((prevIndex) => (prevIndex + 1) % risks.length);
//     }, 5000); 
//     return () => clearInterval(intervalId);
//   }, [risks.length]);

//   return (
//     <div className='w-[90%] bg-grey-500 rounded-2xl xl:w-[1085.19px] mx-auto py-[30px] px-2 md:px-12'>
//       <div className="flex flex-col-reverse lg:flex-row  justify-center items-center gap-[50px]">
//         <div className="flex flex-col justify-between h-[165px] md:h-[155px] lg:h-[115.57px]">
//           <div className="">
//           <h3 className='font-k2d font-semibold text-xl md:text-[24px] text-primary-300 text-center lg:text-start'>{risks[activeIndex].title}</h3>
//           </div>
//           <div className='pt-3'>
//             <Toggle isActive={activeIndex === 1} onClick={() => toggleRisk()} />
//           </div>
//         </div>
//         <div className="bg-white w-[330px] md:w-[488px] md:h-[456px] lg:w-[515.19px] rounded-[7px] py-6 px-3 md:px-5 lg:py-[18px] lg:px-[14px] space-y-5">
//           <div className="w-[300px] md:w-[440px] lg:w-[410px] h-[248px]">
//             <img src={risks[activeIndex].image} alt={risks[activeIndex].altText} className="w-full h-full" loading="lazy" />
//           </div>
//           <div className="font-inter space-y-4">
//             <h3 className='text-[20px]  text-black-grey'>{risks[activeIndex].heading}</h3>
//             <p className='text-sm text-black-100'>{risks[activeIndex].description}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Risks;

import React, { useState, useEffect } from 'react';
import Risk1 from '../../assets/images/home-img_11.png';
import Risk2 from '../../assets/images/home-img_13.png';
import Toggle from '../helpers/Toggle'; 
import { useTranslation } from "react-i18next"; 

const Risks = () => {
  const { t } = useTranslation(); 

  const risks = [ 
    {
      title: t("risk.title1"), 
      image: Risk1,
      altText: "Risk Image 1",
      heading: t("risk.heading1"), 
      description: t("risk.description1") 
    },
    {
      title: t("risk.title2"),
      image: Risk2,
      altText: "Risk Image 2",
      heading: t("risk.heading2"),
      description: t("risk.description2")
    }
  ];

  // State to track the current active risk
  const [activeIndex, setActiveIndex] = useState(0);

  // Function to handle manual toggle
  const toggleRisk = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % risks.length);
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % risks.length);
    }, 5000); 
    return () => clearInterval(intervalId);
  }, [risks.length]);

  return (
    <div className='w-[90%] bg-grey-500 rounded-2xl xl:w-[1085.19px] mx-auto py-[30px] px-2 md:px-12'>
      <div className="flex flex-col-reverse lg:flex-row  justify-center items-center gap-[50px]">
        <div className="flex flex-col justify-between h-[165px] md:h-[155px] lg:h-[115.57px]">
          <div className="">
            <h3 className='font-k2d font-semibold text-xl md:text-[24px] text-primary-300 text-center lg:text-start'>
              {risks[activeIndex].title} 
            </h3>
          </div>
          <div className='pt-3'>
            <Toggle isActive={activeIndex === 1} onClick={() => toggleRisk()} />
          </div>
        </div>
        <div className="bg-white w-[330px] md:w-[488px] md:h-[456px] lg:w-[515.19px] rounded-[7px] py-6 px-3 md:px-5 lg:py-[18px] lg:px-[14px] space-y-5">
          <div className="w-[300px] md:w-[440px] lg:w-[410px] h-[248px]">
            <img src={risks[activeIndex].image} alt={risks[activeIndex].altText} className="w-full h-full" loading="lazy" />
          </div>
          <div className="font-inter space-y-4">
            <h3 className='text-[20px] text-black-grey'>
              {risks[activeIndex].heading} 
            </h3>
            <p className='text-sm text-black-100'>
              {risks[activeIndex].description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Risks;
