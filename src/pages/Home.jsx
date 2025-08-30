import React from "react";
import GetInTouch from "@/components/home/GetInTouch";
import HeroBanner from "@/components/home/hero";
import AnimationCounter from "@/components/home/AnimationCounter";
import FounderDesk from "@/components/home/FounderDesk";
import Matters from "@/components/home/Matters";
import SecondMatters from "@/components/home/SecondMatters";
import BrandSliderWrapper from "@/components/home/brandSliderWrapper";
import Benefits from "@/components/home/Benefits";
import Risks from "@/components/home/Risk";
import Icons from "@/components/home/Icons";
import HappyCustomers from "@/components/home/HappyCustomer";
import Hero from "@/components/helpers/Hero";

const Home = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center text-white text-2xl overflow-x-hidden lg:min-h-[80vh]">
      <Hero />
      <BrandSliderWrapper />
      <div className="space-y-14">
        <Risks />
        <Benefits />
      </div>
      <FounderDesk />
      <Matters />
      <SecondMatters />
      <AnimationCounter />
      <HappyCustomers />
      <Icons />
      <GetInTouch />
    </div>
  );
};

export default Home;
