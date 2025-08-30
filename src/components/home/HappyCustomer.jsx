import React from 'react'
import { testimonialDb } from '@/db/index'
import TestimonialSlider from './Testimonials'
import TestimonialCard from '../cards/TestimonialCard'
import { useTranslation } from "react-i18next";


const HappyCustomers = () => {
  const { t } = useTranslation(); 

  return (
    <div className="w-full h-full bg-white flex flex-col justify-center items-center py-10 space-y-10">
        <div className="font-semibold font-k2d text-center flex flex-col justify-center items-center">
          <div className="bg-white border rounded-full inline-block p-2 mb-4">
            <h2 className="py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-[#E7E1E1] text-black-grey">
              {t("happyCustomer.heading")}
            </h2>
          </div>
          <h3 className="text-primary-300  px-4 lg:px-[220px] 2xl:px-[330px] font-k2d font-semibold text-sm sm:text-xl md:text-2xl  ">
            {t("happyCustomer.message")}
          </h3>
        </div>
        <TestimonialSlider Card={TestimonialCard} data={testimonialDb} />
      </div>
  )
}

export default HappyCustomers