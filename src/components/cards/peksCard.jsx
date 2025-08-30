import React from 'react';

const PeksCard = ({ imageSrc, altText, title }) => {
  return (
    <div className=' md:mx-auto bg-[#FFFFFF] w-[373px]  lg:w-[373px] h-[308px] flex flex-col border rounded-lg px-3 py-2 shadow-lg mt-8'>
      <img 
        src={imageSrc}  alt={altText} className='w-[50px] h-[50px]    ' 
      />
      <h3 className='text-[#02325A] text-[24px] font-k2d mt-4  text-start leading-30px '>
        {altText}
      </h3>
      <p className='text-start text-[#101010] text-[16px] pt-2  font-k2d w-[320px] h-[120px] text-base leading-24px'>
        {title}
      </p>
    </div>
  );
};

export default PeksCard;
