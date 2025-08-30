// import React from 'react';
// import { useTranslation } from "react-i18next";

// const Benefits = ({ title, image, altText, heading, description }) => {
//   return (
//     <div className='w-[90%] bg-grey-500 rounded-2xl  xl:w-[1085.19px] mx-auto py-[30px] px-2 md:px-12'>
//       <div className="flex flex-col-reverse lg:flex-row  justify-center items-center gap-[52px]">
//         <div className="">
//           <h3 className='font-k2d font-semibold text-xl md:text-2xl text-primary-300 text-center lg:text-start lg:pr-6'>{title}</h3>
//         </div>
//         <div className="bg-white w-[330px] md:w-[488px] md:h-[456px] lg:w-[480px] rounded-[7px] py-6 px-3 md:px-5 lg:py-[18px] lg:px-[14px] space-y-4">
//           <div className="w-[300px] md:w-[440px] lg:w-[410px] h-[248px]">
//             <img src={image} alt={altText} className='w-full h-full' loading="lazy"/>
//           </div>
//           <div className="font-inter space-y-4">
//             <h4 className='text-lg text-black-grey'>{heading}</h4>
//             <p className='text-sm  text-black-100'>{description}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Benefits;


import React from 'react';
import { useTranslation } from "react-i18next";
import benefitImage from "../../assets/images/home-img_12.png"

const Benefits = ({ image }) => {
  const { t } = useTranslation(); 

  return (
    <div className='w-[90%] bg-grey-500 rounded-2xl  xl:w-[1085.19px] mx-auto py-[30px] px-2 md:px-12'>
      <div className="flex flex-col-reverse lg:flex-row  justify-center items-center gap-[52px]">
        <div className="">
          <h3 className='font-k2d font-semibold text-xl md:text-2xl text-primary-300 text-center lg:text-start lg:pr-6'>
            {t('benefits.title')} 
          </h3>
        </div>
        <div className="bg-white w-[330px] md:w-[488px] md:h-[456px] lg:w-[480px] rounded-[7px] py-6 px-3 md:px-5 lg:py-[18px] lg:px-[14px] space-y-4">
          <div className="w-[300px] md:w-[440px] lg:w-[410px] h-[248px]">
            <img src={benefitImage} alt={t('benefits.altText')} className='w-full h-full' loading="lazy"/>
          </div>
          <div className="font-inter space-y-4">
            <h4 className='text-lg text-black-grey'>
              {t('benefits.heading')}
            </h4>
            <p className='text-sm  text-black-100'>
              {t('benefits.description')} 
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Benefits;
