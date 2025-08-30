// import React from "react";
// import { useTranslation } from "react-i18next";


// const TestimonialCard = ({ _id, author, image, content }) => {
//   return (
//     <div
//       className="flex flex-col-reverse lg:flex-row h-[550px] md:h-[500px] lg:h-[361px] items-center"
//       key={_id}
//     >
//       <div className="w-[330px] md:w-[594px] h-[350px] md:h-[265px] lg:h-[337px] py-8 md:py-10 lg:py-[21px] pl-[27px] pr-4 mt-[24px] flex flex-col justify-between relative border-b-4 border-[rgba(0,0,0,0.25)] shadow-[0px_6px_4px_6px_rgba(0,0,0,0.25)] lg:shadow-[4px_6px_4px_0px_rgba(0,0,0,0.25)] text-grey-600">
//         <p className="text-base md:text-[19.5px] font-inter  lg:w-[353px] ">{`"${content}"`}</p>
//         <p className="font-semibold font-k2d text-xl md:text-2xl">— {author}</p>
//       </div>
//       <div className="w-[254px] h-[254px] md:w-[304px] md:h-[304px] lg:w-[354px] lg:h-[280px] absolute -top-2 md:-top-4 lg:right-0 ">
//         <img
//           src={image}
//           alt={author}
//           className="w-full h-full object-contain"
//         />
//       </div>
//     </div>
//   );
// };

// export default TestimonialCard;

import React from "react";
import { useTranslation } from "react-i18next";

const TestimonialCard = ({ _id, author, content, image }) => {
  const { t } = useTranslation(); 

  return (
    <div
      className="flex flex-col-reverse lg:flex-row h-[550px] md:h-[500px] lg:h-[361px] items-center"
      key={_id}
    >
      <div className="w-[330px] md:w-[594px] h-[350px] md:h-[265px] lg:h-[337px] py-8 md:py-10 lg:py-[21px] pl-[27px] pr-4 mt-[24px] flex flex-col justify-between relative border-b-4 border-[rgba(0,0,0,0.25)] shadow-[0px_6px_4px_6px_rgba(0,0,0,0.25)] lg:shadow-[4px_6px_4px_0px_rgba(0,0,0,0.25)] text-grey-600">
        <p className="text-base md:text-[19.5px] font-inter  lg:w-[353px] ">
          {`"${t(content)}"`} 
        </p>
        <p className="font-semibold font-k2d text-xl md:text-2xl">
          — {t(author)}
        </p>
      </div>
      <div className="w-[254px] h-[254px] md:w-[304px] md:h-[304px] lg:w-[354px] lg:h-[280px] absolute -top-2 md:-top-4 lg:right-0 ">
        <img src={image} alt={t(author)} className="w-full h-full object-contain" />
      </div>
    </div>
  );
};

export default TestimonialCard;

