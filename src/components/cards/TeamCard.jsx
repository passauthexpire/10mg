import React from "react";

const TeamCard = ({ _id, author, image, content, experience }) => {
  return (
    <div
      className="flex flex-col-reverse lg:flex-row h-[550px] md:h-[500px] lg:h-[361px] items-center "
      key={_id}
    >
      <div className="w-[330px] md:w-[594px] h-[350px] md:h-[265px] lg:h-[337px] py-8 md:py-10 lg:py-[21px] pl-[27px] pr-4 mt-[24px] flex flex-col justify-end lg:justify-center items-start border-b-4 border-[rgba(0,0,0,0.25)]   shadow-[0px_6px_4px_6px_rgba(0,0,0,0.25)] lg:shadow-[4px_6px_4px_0px_rgba(0,0,0,0.25)] text-grey-600">
      <p className="font-semibold font-k2d text-xl md:text-2xl ">— {author}</p>
      <div className="lg:pl-8 pt-4">
      <p className="text-base md:text-[19.5px] font-inter  lg:w-[353px] ">{content}</p>
      <p className="text-lg lg:w-[353px] pt-2">{experience}</p>
      </div>
      </div>
      <div className="w-[254px] h-[254px] md:w-[304px] md:h-[304px] lg:w-[354px] lg:h-[280px] absolute  top-4 lg:right-8 ">
        <img
          src={image}
          alt={author}
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default TeamCard;
