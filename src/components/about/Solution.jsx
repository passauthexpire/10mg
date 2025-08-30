import React from "react";
import image2 from "../../assets/images/oursolution image.png";
import Wrapper from "../helpers/Wrapper";
import { useTranslation } from "react-i18next"; // Import useTranslation for translations

const Solution = () => {
  const { t } = useTranslation("about"); // Import useTranslation for translations

  return (
    <Wrapper className="">
      <div className=" bg-[#E5E5EA] flex items-center justify-center  w-full mx-auto lg:h-[606px] rounded-2xl">
        <div className="w-full md:py-8 md:px-10 lg:py-[40px] lg:px-[57.9px] flex flex-col md:flex-row items-center justify-between ">
          <div className="w-full lg:w-[46%] text-left">
            <h2 className="text-greeny-200 font-k2d font-semibold text-[30px] mb-2 border-2 bg-white rounded-full inline-block px-4 py-2">
              {t("solution.title")}
            </h2>
            <h3 className="text-[#2a5279] lg:text-2xl font-k2d mt-4 font-semibold md:pr-4 lg:pr-0">
              {t("solution.detail")}
            </h3>
          </div>

          {/* Image Section */}
          <div className="w-full md-w-[45%] lg:w-[49%] flex justify-end">
            <img
              src={image2}
              alt={t("solution.title")}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default Solution;
