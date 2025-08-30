import Hero from "@/components/faqs/Hero";
import Contact from "@/components/faqs/Contact";
import React from "react";
import Topics from "@/components/faqs/Topics";
import ContactwithMap from "@/components/home/Map";

const Faq = () => {
  return (
    <div className='w-full flex flex-col justify-center items-center lg:min-h-[80vh] overflow-hidden gap-16 lg:gap-28'>
      <Hero/>
      <Topics/>
      <Contact/>
      <ContactwithMap/>
    </div>
  )
}
export default Faq;
