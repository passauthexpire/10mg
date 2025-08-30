import React from "react";
import TestimonialSlider from "../home/Testimonials";
import TeamCard from "../cards/TeamCard";
import { staffDb } from "@/db/careerDb";

const Staff = () => {
  return (
    <div>
      <div className="flex justify-center items-center py-16">
        <div className=" ">
          <div className="flex flex-col">
            <div className="flex justify-center">
              <p className="bg-[#E7E1E1] px-6 text-center rounded-full font-k2d font-semibold text-[30px] text-[#4D4D4D]">
                Staff Spotlight
              </p>
            </div>
            <div className="max-w-[1197px] text-center mt-8">
              <p className="text-center font-k2d font-semibold text-2xl lg:text-[30px] text-[#02325A]">
                What it's like working with 10mg from the best people
              </p>
            </div>
            <div className="">
              <TestimonialSlider Card={TeamCard} data={staffDb} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Staff;
