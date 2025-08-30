// import React from "react";
// import image3 from "../../assets/images/shopping cart.png";

// const SecondMatters = () => {
//   return (
//     <div className="text-center">
//       <div className="bg-white text-center">
//         <h2 className="text-black-grey text-[30px] inline-block p-2 font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl">
//           Less burden for healthcare providers, lower out-of-pocket costs for
//           patients.
//         </h2>
//       </div>

//       <div className="my-10">
//         <h3 className="text-primary-300 text-center  px-2 md:px-6  lg:px-[120px] 2xl:px-[240px] font-k2d font-semibold text-sm sm:text-xl md:text-2xl">
//           Our partnerships and financing with medication manufacturers close the
//           supply chain gap, giving healthcare providers a 23% discount and
//           patients a 15% cost reduction.
//         </h3>
//       </div>

//       <div className="w-[70%] mb-6 lg:w-[832px] lg:h-[578px] mx-auto">
//         <div className="">
//           <img
//             src={image3}
//             alt="SecondMatters Image"
//             className="w-full mt-6"
//             loading="lazy"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SecondMatters;

import React from "react";
import image3 from "../../assets/images/shopping cart.png";
import { useTranslation } from "react-i18next"; 

const SecondMatters = () => {
  const { t } = useTranslation(); // Initialize the translation function

  return (
    <div className="text-center">
      <div className="bg-white text-center">
        <h2 className="text-black-grey text-[30px] inline-block p-2 font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl">
          {t('secondMatters.heading')} 
        </h2>
      </div>

      <div className="my-10">
        <h3 className="text-primary-300 text-center px-2 md:px-6 lg:px-[120px] 2xl:px-[240px] font-k2d font-semibold text-sm sm:text-xl md:text-2xl">
          {t('secondMatters.message')} 
        </h3>
      </div>

      <div className="w-[70%] mb-6 lg:w-[832px] lg:h-[578px] mx-auto">
        <div className="">
          <img
            src={image3}
            alt="SecondMatters Image"
            className="w-full mt-6"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default SecondMatters;
