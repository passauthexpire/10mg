import React from 'react';
import { brandSlideDb } from '@/db/index';
import Marquee from "react-fast-marquee";
import { useTranslation } from "react-i18next";


const BrandSliderWrapper = () => {
  const { t } = useTranslation();  

  return (
    <>
      <h3 className="font-k2d text-xl lg:text-2xl font-bold text-[#02325A] text-center mt-8 py-8">{t("brandSliderHeading.title")}</h3>
      <Marquee
        speed={50}           
        gradient={false}      
        pauseOnHover={true}  
        loop={0} 
      >
        <div className="w-full flex gap-8">
          {brandSlideDb && brandSlideDb.map((slide) => (
            <div className="w-[150px] md:w-[200px] h-[120px] md:h-[180px] flex justify-center items-center rounded-2xl" key={slide.id}>
              <img
                src={slide.image} 
                alt={`slide-${slide.id}`}
                className="w-[70%] h-[80%]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </Marquee>
    </>
  );
}

export default BrandSliderWrapper;
