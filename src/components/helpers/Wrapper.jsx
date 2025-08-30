import React from "react";

const Wrapper = ({children, className}) => {
  return (
    <div className={`w-full max-w-11/12 md:max-w-[90%] lg:w-[1200px] lg:max-w-full mx-auto rounded-2xl ${className}`}>
      {children}
    </div>
  );
};

export default Wrapper;
