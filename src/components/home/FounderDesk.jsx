// import React from "react";
// import icon from "../../assets/images/icon 1.png";
// import image4 from "../../assets/images/quotes[1].png";

// const FounderDesk = () => {
//   return (
//     <div className="w-full mx-auto flex items-center justify-center p-4  bg-off-white mt-16">
//       <div className="text-center ">
//         {/* Founder's Desk Heading */}
//         <div className="border rounded-full p-2 bg-white mt-8 inline-block">
//           <h2 className="py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-[#E7E1E1] text-black-grey">
//             Founder's Desk
//           </h2>
//         </div>
      
//         {/* Paragraph write-up */}
//         <div className="relative mt-8 md:mt-16">
//         <div className="absolute lg:top-[-80px] 2xl:top-[-132px] left-0 2xl:left-8 hidden lg:block">
//             <div className="w-36 h-36 lg:w-32 lg:h-32 2xl:w-40 2xl:h-40 rounded-full border border-slate-400 hidden md:flex justify-center items-center">
//               <img src={image4} alt="Quotes" className=" " loading="lazy" />
//             </div>
//           </div>
//           <h3  className="mt-3 text-primary-300 font-k2d text-[24px] pb-8 px-6 lg:px-[120px] 2xl:px-[224px] text-center font-semibold text-sm sm:text-xl md:text-2xl">
//             At 10mg health, we are working together to change how health care is
//             paid for in developing countries using new technology. Our goal is
//             to help healthcare providers get the money they need by helping
//             lenders offer safe financing through our systems.
//           </h3>
//         </div>

//         {/* Author and Title */}
//         <div className="text-end pr-20">
//           <h3 className="text-primary-300 text-base">Christain Nwachukwu</h3>
//           <h3 className="text-neutral-400 text-base">
//             CHIEF EXECUTIVE OFFICER
//           </h3>
//           {/* Image moved to the end */}
//           <div className="flex justify-end mt-6 ">
//             <img src={icon} alt="icon" className="flex justify-center" loading="lazy" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FounderDesk;


import React from "react";
import icon from "../../assets/images/icon 1.png";
import image4 from "../../assets/images/quotes[1].png";
import { useTranslation } from "react-i18next"; // Import useTranslation

const FounderDesk = () => {
  const { t } = useTranslation(); // Initialize useTranslation hook

  return (
    <div className="w-full mx-auto flex items-center justify-center p-4  bg-off-white mt-16">
      <div className="text-center ">
        {/* Founder's Desk Heading */}
        <div className="border rounded-full p-2 bg-white mt-8 inline-block">
          <h2 className="py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-[#E7E1E1] text-black-grey">
            {t('founder.heading')} {/* Translate the heading */}
          </h2>
        </div>

        {/* Paragraph write-up */}
        <div className="relative mt-8 md:mt-16">
          <div className="absolute lg:top-[-80px] 2xl:top-[-132px] left-0 2xl:left-8 hidden lg:block">
            <div className="w-36 h-36 lg:w-32 lg:h-32 2xl:w-40 2xl:h-40 rounded-full border border-slate-400 hidden md:flex justify-center items-center">
              <img src={image4} alt="Quotes" className=" " loading="lazy" />
            </div>
          </div>
          <h3 className="mt-3 text-primary-300 font-k2d text-[24px] pb-8 px-6 lg:px-[120px] 2xl:px-[224px] text-center font-semibold text-sm sm:text-xl md:text-2xl">
            {t('founder.message')} {/* Translate the message */}
          </h3>
        </div>

        {/* Author and Title */}
        <div className="text-end pr-20">
          <h3 className="text-primary-300 text-base">
            {t('founder.author')} {/* Translate the author */}
          </h3>
          <h3 className="text-neutral-400 text-base">
            {t('founder.authorTitle')} {/* Translate the author title */}
          </h3>

          {/* Image moved to the end */}
          <div className="flex justify-end mt-6 ">
            <img src={icon} alt="icon" className="flex justify-center" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FounderDesk;
