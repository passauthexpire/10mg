import { useState, useEffect } from 'react';
import line from '../../assets/icons/line.svg';

const Toggle = ({ activeIndex, onClick }) => {
  return (
    <div className="flex gap-2 justify-center lg:justify-start">
      <div
        className={`w-[90px] h-[2px] rounded-full font-bold ${activeIndex === 0 ? 'bg-[#3D86C3]' : 'bg-grey-400'}`}
        onClick={() => onClick(0)}
      ></div>
      <div
        className={`w-[90px] h-[2px] rounded-full ${activeIndex === 1 ? 'bg-[#3D86C3]' : 'bg-grey-400'}`}
        onClick={() => onClick(1)}
      ></div>
      <div
        className={`w-[90px] h-[2px] rounded-full ${activeIndex === 2 ? 'bg-[#3D86C3]' : 'bg-grey-400'}`}
        onClick={() => onClick(2)}
      ></div>
    </div>
  );
};

const HealthCare = ({ subtitle, className, data }) => {


  // State to track the current active index
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatically toggle every 5 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % data.length);
    }, 5000); // Adjust the interval duration as needed

    // Cleanup the interval on component unmount
    return () => clearInterval(intervalId);
  }, [data.length]);

  return (
    <div className="container mx-auto max-w-[1200px] min-h-[785px] rounded-2xl p-1 sm:p-4 flex flex-col items-center justify-evenly gap-4 ">
      <p className="py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-[#E7E1E1] text-black-grey">
        {subtitle}
      </p>
      <div className="w-full xl:min-h-[504px] bg-off-white shadow-custom py-8 px-4 rounded-[15px] flex lg:flex-row flex-col justify-center gap-6">
        <div className={`w-full lg:w-1/2 text-primary-200 font-k2d space-y-4 text-center lg:text-start`}>
          <h3 className={`font-k2d font-semibold text-xl ${className}  md:text-3xl lg:text-2xl xl:text-3xl`}>
            {data[activeIndex].title}
          </h3>
          <div className="xl:pr-8 space-y-2 font-k2d">
            <img src={line} alt="line" loading='lazy' />
            <p className="lg:text-base xl:text-xl font-medium">
              {data[activeIndex].txt}
            </p>
            <p className="lg:leading-8 text-sm xl:text-base">
              {data[activeIndex].para}
            </p>
            <span className="w-full flex justify-start rotate-180">
              <img src={line} alt="line" className="justify-end" loading='lazy' />
            </span>
            <div className="pt-3 lg:pt-10">
              <Toggle activeIndex={activeIndex} onClick={(index) => setActiveIndex(index)} />
            </div>
          </div>
        </div>
        <div className="">
          <img src={data[activeIndex].img} alt="healthcare" className="w-full lg:w-auto rounded-lg" loading='lazy' />
        </div>
      </div>
    </div>
  );
};

export default HealthCare;
