/* eslint-disable no-unused-vars */
import React from 'react';

const ImpactCard = ({ imageSrc, altText, title }) => {
  return (
      <div className='mx-2 md:mx-auto bg-off-white w-[373px] md:w-[360px] lg:w-[373px] h-[394px] flex flex-col items-center border rounded-lg p-0 shadow-xl'>
      <img src={imageSrc} alt={altText} className='min-w-full lg:h-[270px] object-cover rounded-t-lg' loading='lazy' />
      <h3 className='text-start  text-[#2a5279] pt-2 px-3'>
        {title}
      </h3>
    </div>
  );
};

export default ImpactCard;
