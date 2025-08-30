import Impact from "@/components/about/Impact";
import Opportunity from "@/components/about/Opportunity";
import Problem from "@/components/about/Problem";
import Solution from "@/components/about/Solution";
import Jumbotron from "@/components/cards/Jumbotron";
import bg from "../assets/icons/About hero image.png"
import BrandSliderWrapper from "@/components/home/brandSliderWrapper";
import Founder from "@/components/about/Founder";
import GetInTouch from "@/components/home/GetInTouch";
import { useTranslation } from "react-i18next"; // Import useTranslation for translations





const About = () => {
  const { t } = useTranslation('about'); // Import useTranslation for translations
  return (
    <div className="text-2xl py-[28%] md:py-[11%] lg:py-[8%] 2xl:py-[6%]">
      <Jumbotron  title={t("hero.title")} opacity="bg-opacity-60" image={bg}/>
      <BrandSliderWrapper/>
      <Problem />
      <Founder/>
      <Solution />
      <Impact/>
      <Opportunity />
      <GetInTouch/>
    </div>
  );
};

export default About;
