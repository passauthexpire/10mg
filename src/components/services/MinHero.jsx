import React from "react";
import minhero from "../../assets/images/minHero.png";

const MinHero = () => {
  return (
    <div className="max-h-[528px] h-[400px] lg:h-[528px] w-full my-5  container mx-auto max-w-[1200px] relative rounded-lg flex flex-col justify-center items-center">
      <img
        src={minhero}
        alt="min hero"
        className="w-[98%] h-full rounded-2xl "
        loading='lazy'
      />
      <div className="flex justify-center items-center flex-col gap-5 absolute top-0 w-full h-full">
        <p className="font-k2d font-extrabold text-white text-2xl sm:text-4xl lg:text-6xl max-w-[715px] text-center leading-[64px] px-2">Unlock possibilities with 10MG</p>
        <button className="w-full py-1 text-primary-200 bg-white border border-[#C3E3FD] rounded-full max-w-[173px] shadow-inner-custom">Get started</button>
      </div>
    </div>
  );
};

export default MinHero;
