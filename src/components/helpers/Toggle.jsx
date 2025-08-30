import React from 'react';

const Toggle = ({ isActive, onClick }) => {
  return (
    <div className="flex gap-2 justify-center lg:justify-start">
      <div
        className={`w-[90px] h-[2px] rounded-full font-bold ${isActive ? 'bg-red-100' : 'bg-grey-400'}`}
        onClick={() => onClick(0)}
      ></div>
      <div
        className={`w-[90px] h-[2px] rounded-full ${!isActive ? 'bg-red-100' : 'bg-grey-400'}`}
        onClick={() => onClick(1)}
      ></div>
      {/* <div
        className={`w-[90px] h-[2px] rounded-full ${!isActive ? 'bg-red-100' : 'bg-grey-400'}`}
        onClick={() => onClick(2)}
      ></div> */}
    </div>
  );
};

export default Toggle;
