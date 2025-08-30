import React from "react";
import icon from "../../assets/images/icon 1.png";
import image4 from "../../assets/images/quotes[1].png";
import { useTranslation } from "react-i18next"; // Import useTranslation for translations

const Founder = () => {
  const { t } = useTranslation('about'); // Import useTranslation for translations

  return (
    <div className="w-full mx-auto lg:h-[444.5px] flex flex-col items-center justify-between  bg-secondary-100 my-32">
      <div className="w-full flex  justify-between items-center h-[80%] lg:pt-8">
      
        <div className="w-full relative flex  items-center">
        <div className="absolute lg:top-[-2.8rem] lg:left-[2rem] 2xl:top-[-5rem] 2xl:left-[4rem] hidden lg:block">
            <div className="w-36 h-36  lg:w-32 lg:h-32 2xl:w-40 2xl:h-40 rounded-full border border-slate-400 hidden md:flex justify-center items-center">
              <img src={image4} alt="Quotes" className=" " loading='lazy' />
            </div>
          </div>
          <h3  className="mt-3 text-primary-300 font-k2d text-2xl pb-8 text-center px-4 lg:px-[10rem] 2xl:px-[14.8rem]">
            “{t("founder")}”
          </h3>
        </div>
      </div>
      <div className="w-full flex justify-end pr-32 pb-8">
            <img src={icon} alt="icon" className="" loading='lazy' />
        </div>
    </div>
  );
};

export default Founder;
