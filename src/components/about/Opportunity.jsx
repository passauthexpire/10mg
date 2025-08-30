import React from "react";
import image3 from "../../assets/images/oppotunity img.png";
import Wrapper from "../helpers/Wrapper";
import { useTranslation } from "react-i18next"; // Import useTranslation for translations

const Opportunity = () => {
  const { t } = useTranslation("about"); // Import useTranslation for translations
  return (
    <Wrapper className="pb-28">
      <div className="bg-[#E5E5EA] flex items-center justify-center  w-full mx-auto lg:h-[606px] rounded-2xl lg:mt-[180px]">
        <div className="w-full md:py-8 md:px-10 lg:py-[40px] lg:px-[57.9px] flex flex-col md:flex-row items-center justify-between">
          <div className="w-full lg:w-[47.5%] text-left">
            <h2 className="text-greeny-200 font-k2d font-semibold text-[30px] mb-2 border-2 bg-white rounded-full inline-block px-4 py-2">
              {t("opportunity.title")}
            </h2>
            <h3 className="text-[#2a5279] lg:text-2xl font-k2d mt-4 font-semibold md:pr-4 lg:pr-0">
              {t("opportunity.detail")}
            </h3>
          </div>
          <div className="w-full md-w-[45%] lg:w-[49%] flex justify-end">
            <img
              src={image3}
              alt={t("opportunity.title")}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default Opportunity;
