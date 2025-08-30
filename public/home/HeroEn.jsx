import React from "react";
import banner from "../../src/assets/images/hero_home.png"
import { Link } from "react-router-dom";

const HeroEn = ({ openModal }) => {
  return (
    <div className="w-[90%] mx-auto md:mt-0 pt-24">
      <div className="w-full flex-shrink-0 relative h-[350px] md:h-[520px] lg:h-[700px] max-h-[900px] bg-primary-200 rounded-t-2xl overflow-hidden">
        <img
          src={banner}
          alt="hero-banner"
          className="w-full h-full object-cover rounded-t-2xl"
        />
        <div className="w-full lg:w-[60%] h-full absolute md:left-0 top-0 rounded-t-2xl flex flex-col text-center items-center lg:text-start lg:items-start text-white bg-dark bg-opacity-50 md:bg-opacity-30 lg:backdrop-blur-md ">
          <div className="w-full lg:w-[544px] lg:h-[501px] absolute lg:left-[80px] 2xl:left-[100px] top-[30px]">
            <h1 className="w-full hidden md:block font-k2d md:text-[3rem] lg:text-[4rem] px-4 lg:px-0" style={{ lineHeight: "64.79px" }}>
              Make <span className="font-k2d md:text-[3rem] lg:text-[4rem] text-[#ece710]">safer</span> and <span className="font-k2d md:text-[3rem] lg:text-[4rem] text-[#26ed04]">faster</span> lending decisions with our credit scoring solution for healthcare loans.
            </h1>
            <p className="font-inter font-[400] hidden md:block py-[27px] text-[1rem] text-white px-4 lg:px-0" style={{ lineHeight: "28px" }}>
              Our credit scoring solution helps lenders like you make safe lending decisions, so healthcare providers can get affordable loans and medications without collateral.
            </p>
            <div className="w-full flex items-center justify-center lg:justify-start pt-10 md:pt-4">
              <Link className="px-4 md:px-10 text-sm py-[11px] w-32 md:w-[180px] items-center mr-3 text-dark bg-gradient-to-t from-slate-300 to-white hover:font-semibold rounded-full text-center" onClick={openModal}>
                Watch Video
              </Link>
              <Link className="px-4 md:px-10 text-sm w-32 md:w-[180px] py-[11px] items-center text-white hover:font-semibold border border-[#C3E3FD] rounded-full text-center">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroEn;
