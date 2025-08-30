import React from "react";
import banner from "../../src/assets/images/hero_home.png"
import { Link } from "react-router-dom";

const HeroFr = ({ openModal }) => {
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
            <h1 className="w-full text-[1.8rem] pt-8 font-k2d md:text-[3.5rem] px-4 lg:px-0 lg:leading-[50px]">
              Prenez des décisions de prêt plus <span className="font-k2d text-[2rem] md:text-[3rem] lg:text-[4rem] text-[#ece710]">sûres</span> et <span className="font-k2d text-[2rem] md:text-[3rem] lg:text-[4rem] text-[#26ed04]">rapides</span> grâce à notre solution de scoring de crédit pour les prêts dans le secteur de la santé.
            </h1>
            <p className="font-inter font-[400] hidden md:block py-[27px] text-[1rem] text-white px-4 lg:px-0" style={{ lineHeight: "28px" }}>
              Notre solution de scoring de crédit aide les prêteurs à prendre des décisions sûres, afin que les professionnels de santé puissent obtenir des prêts abordables et des médicaments sans garantie.
            </p>
            <div className="w-full flex items-center justify-center lg:justify-start pt-10 md:pt-4">
              <Link className="px-4 md:px-xl text-sm py-[11px] md:w-[180px] items-center mr-3 text-dark bg-gradient-to-t from-slate-300 to-white hover:font-semibold rounded-full text-center" onClick={openModal}>
                Regarder la vidéo
              </Link>
              <Link className="px-4 md:px-xl text-sm py-[11px] md:w-[180px] items-center text-white hover:font-semibold border border-[#C3E3FD] rounded-full text-center">
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroFr;
