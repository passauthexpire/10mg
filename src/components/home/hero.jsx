import React from "react";
import banner from "@/assets/images/hero_home.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // Import useTranslation for translations
import { useLanguage } from "@/contexts/LanguageContext";

const HeroBanner = ({ openModal }) => {
  const { t } = useTranslation();
  const { locale } = useLanguage();
  const headlineParts = t("hero.headline").split("#");
  // console.log(headlineParts);

  return (
    <div className="w-[90%] mx-auto md:mt-0 pt-24">
      <div className="w-full flex-shrink-0 relative h-[380px] md:h-[450px] lg:h-[650px] lg:max-h-[680px] bg-primary-200 rounded-t-2xl overflow-hidden">
        <img
          src={banner}
          alt="hero-banner"
          className="w-full h-full object-cover rounded-t-2xl"
        />
        <div className={`w-full lg:w-[60%] h-full absolute md:left-0 top-0 rounded-t-2xl flex flex-col text-center items-center lg:text-start lg:items-start text-white bg-dark bg-opacity-50 md:bg-opacity-30 lg:backdrop-blur-md `}>
          <div className="w-full lg:w-[544px] lg:h-[501px] absolute lg:left-[80px] 2xl:left-[100px] top-[30px]">
            <h1
              className={`w-full font-k2d text-[1.8rem] pt-8 lg:pt-0 md:text-[3rem]  px-4 lg:px-0 md:leading-10 ${
                locale === "fr" || locale === "pcm"
                  ? "lg:leading-[56px] lg:text-[3.2rem]"
                  : "lg:leading-[64.79px] lg:text-[4rem]"
              }`}
            >
              {headlineParts[0]}
              <span className="font-k2d text-[2rem] md:text-[3rem] lg:text-[4rem] text-[#ece710]">
                {t("hero.safer")}
              </span>
              {headlineParts[1]}
              <span className="font-k2d text-[2rem]  md:text-[3rem] lg:text-[4rem] text-[#26ed04]">
                {t("hero.faster")}
              </span>
              {headlineParts[2]}
            </h1>

            <p className="font-inter font-[400] hidden md:block pt-[27px] text-[1rem] text-white px-4 lg:px-0">
              {t("hero.description")}
            </p>
            <div className="w-full flex items-center justify-center lg:justify-start pt-10 md:pt-4">
              <Link
                className=" px-4 md:px-6 text-sm w-40 py-[11px] lg:w-[180px] items-center mr-3 text-dark bg-gradient-to-t from-slate-300 to-white hover:font-semibold rounded-full text-center"
                onClick={openModal}
              >
                {t("hero.video")}
              </Link>

              <Link className=" px-4 md:px-6 text-sm w-40 lg:w-[180px] py-[11px] items-center text-white hover:font-semibold border border-[#C3E3FD] rounded-full text-center">
                {t("hero.cta2")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
