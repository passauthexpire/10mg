import React from "react";
import line from "../../assets/icons/line.svg";
import Embrace from "../../assets/images/Embrace.png";
import seamless from "../../assets/images/seamless.png";

const Financial = () => {
  const financial = [
    {
      image: seamless,
      title: "Seamless and hurdle-free investing",
      txt: "Investing in a new market can be tricky. At 10mg, we simplify your entry mode to the African healthcare market through generative AI data keyed to long-term KYC analytics. Our system verifies each healthcare provider, ensuring that they meet your funding criteria.",
    },
    {
      image: Embrace,
      title:
        "Embrace social innovative financing and in-depth healthcare data for future transformation",
      txt: "Social innovative financing promotes a holistic approach to healthcare funding, focusing on community impact and sustainability. It explores novel funding models that prioritize social responsibility, ensuring financial strategies align with the goal of improving healthcare accessibility, equity, and outcomes.",
    },
  ];

  return (
    <div className="container mx-auto max-w-[1200px] min-h-[785px] rounded-2xl  p-1 sm:p-4 flex flex-col items-center justify-evenly gap-4 py-5 md:py-0">
      <p className="py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-[#E7E1E1] text-black-grey ">
        For financial institutions
      </p>
      <div className="grid gap-8">
        {financial.map((f, i) => (
          <div
            className="w-full  xl:min-h-[504px] bg-[#E5E5EA] py-8 px-4 rounded-[15px] flex lg:flex-row-reverse flex-col-reverse justify-center items-center gap-6"
            key={i}
          >
            <div className="w-full lg:w-1/2 text-primary-200 font-k2d space-y-4 text-center lg:text-start">
              <h3 className="font-k2d font-semibold text-xl md:text-3xl  lg:text-2xl xl:text-3xl  text-[#101010]">
                {f.title}
              </h3>
              <div className="xl:pr-8 space-y-2">
                <img src={line} alt="line" className="text-black" loading="lazy" />
                <p className="font-k2d lg:leading-8 text-sm xl:text-base">
                 {f.txt}
                </p>
                <span className="w-full flex justify-start rotate-180">
                  <img src={line} alt="line" className="justify-end" loading="lazy" />
                </span>
              </div>
            </div>
            <div className="">
              <img
                src={f.image}
                alt="healthcare"
                className="w-full lg:w-auto"
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Financial;
