import React from "react";
import bg from "../../assets/images/abt_hero.png";

const Jumbotron = ({
  title = "",
  subtitle = "",
  label,
  variant = "green-600",
  image = bg,
  opacity,
  islabel = false,
}) => {
  
  return (
    <div
      className="w-11/12 h-[300px] md:h-[500px] 2xl:w-[1316px] lg:h-[627px] mx-auto  bg-cover  md:bg-no-repeat rounded-t-xl"
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      <div
        className={`w-full h-full bg-black rounded-t-xl ${opacity}`}
      >
        <div className="w-full h-full flex flex-col justify-center items-center bg-transparent rounded-t-xl">
          <div className="text-center w-full md:max-w-[80%] flex flex-col justify-center items-center bg-transparent text-white">
            {islabel && (
              <div className="w-full flex justify-center">
                <h3
                  className={`bg-off-white py-[5px] px-[20px] rounded-full text-xl text-center text-green-600 mb-3`}
                >
                  {label}
                </h3>
              </div>
            )}
            <h1
              className="text-3xl px-6 md:px-2 lg:px-0 font-semibold text-secondary-foreground bg-transparent font-k2d md:text-[3.5rem] 2xl:text-[4rem] md:leading-[55px] lg:leading-[64.79px]"
            >
              {title}
            </h1>
            <p className="lg:w-1/2 text-center text-lg text-secondary-foreground font-semibold bg-transparent pt-4 md:mt-0 px-4 lg:px-8 2xl:px-16">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jumbotron;
