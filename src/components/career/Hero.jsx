import React from "react";
import careerhero from "../../assets/images/career hero.png";
import { useTranslation } from "react-i18next";

const Hero = () => {
    const { t } = useTranslation('careers');
    return (
        <div className='lg:mb-8'>
            <div className="min-h-[627px] w-full md:w-11/12 2xl:w-[1316px] mx-auto">
                <div className="pt-16 lg:pt-[6.3rem] px-4 md:px-2 lg:px-0">
                    <div className="flex justify-center lg:justify-between flex-col-reverse lg:flex-row gap-2">
                        <div className="flex flex-col gap-6 py-6 lg:py-0">
                            <h1
                                className='lg:w-[567px] text-center lg:text-left lg:min-h-[260px] font-k2d font-medium text-4xl md:text-5xl lg:text-[64px] lg:leading-[64px]'
                                style={{
                                    background: 'linear-gradient(to right, #000000, #CCCACA)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent'
                                }}
                            >
                            {t("hero.title")}
                            </h1>
                            <p className='lg:w-[419px] text-center lg:text-left lg:h-[84px] text-[16px] font-inter text-black'>
                                {t("hero.subtitle")}
                            </p>
                            <div className="text-center lg:text-left">
                            <button className='bg-[#0053BA] px-4  h-[40px] rounded-full text-white font-inter text-16px'>{t("hero.cta")}</button>
                            </div>
                        </div>
                        <div className="w-full">
                            <img src={careerhero} alt="hero" className="object-cover w-full" />
                        </div>
                    </div>

                </div>
            </div>
          </div>
  );
};

export default Hero;
