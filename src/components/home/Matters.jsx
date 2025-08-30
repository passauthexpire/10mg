// import React from 'react'
// import image from '../../assets/images/10 MG NEW DASH.png'

// const Matters = () => {
//   return (
//     <div className='bg-off-white text-center p-4 sm:p-6 md:p-8 m-4 sm:m-6 md:m-8 lg:mt-16'>
//       {/* Heading Section */}
//       <div className='bg-white border rounded-full inline-block p-2 mb-4'>
//         <h2 className='py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-[#E7E1E1] text-black-grey'>Why it Matters</h2>
//       </div>
      
//       {/* Paragraph Section */}
//       <div className='mb-6'>
//         <h3 className='text-primary-300  sm:px-4 md:px-6  lg:px-[120px] 2xl:px-[240px] font-k2d font-semibold text-sm sm:text-xl md:text-2xl'>
//           Using our credit score solution, you're not just protecting your investment; you're also helping healthcare providers access essential resources for their communities. It's a win-win.
//         </h3>
//       </div>
      
//       {/* Image Section */}
//       <div className='w-10/12 mb-6 lg:w-[832px] lg:h-[578px] mx-auto'>
//         <div className="">
//         <img 
//           src={image} 
//           alt="SecondMatters Image" 
//           className='w-full mt-6' 
//           loading='lazy'
//         />
//         </div>
//       </div>
      
//     </div>
//   )
// }

// export default Matters


import React from 'react';
import image from '../../assets/images/10 MG NEW DASH.png';
import { useTranslation } from 'react-i18next'; // Import useTranslation

const Matters = () => {
  const { t } = useTranslation(); // Initialize useTranslation hook

  return (
    <div className='bg-off-white text-center p-4 sm:p-6 md:p-8 m-4 sm:m-6 md:m-8 lg:mt-16'>
      {/* Heading Section */}
      <div className='bg-white border rounded-full inline-block p-2 mb-4'>
        <h2 className='py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-[#E7E1E1] text-black-grey'>
          {t('matters.heading')} 
        </h2>
      </div>
      
      {/* Paragraph Section */}
      <div className='mb-6'>
        <h3 className='text-primary-300 sm:px-4 md:px-6 lg:px-[120px] 2xl:px-[240px] font-k2d font-semibold text-sm sm:text-xl md:text-2xl'>
          {t('matters.message')} 
        </h3>
      </div>
      
      {/* Image Section */}
      <div className='w-10/12 mb-6 lg:w-[832px] lg:h-[578px] mx-auto'>
        <div className="">
          <img 
            src={image} 
            alt="SecondMatters Image" 
            className='w-full mt-6' 
            loading='lazy'
          />
        </div>
      </div>
      
    </div>
  );
};

export default Matters;
