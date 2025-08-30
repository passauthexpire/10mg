import Financial from '@/components/services/Financial'
import HealthCare from '@/components/services/HealthCare'
import MinHero from '@/components/services/MinHero'
import SuperCharge from '@/components/services/SuperCharge'
import { healths, Suppliers } from '@/db/index'
import Jumbotron from '@/components/cards/Jumbotron'
import bg from "../assets/icons/Services hero image.png"
import BrandSliderWrapper from "@/components/home/brandSliderWrapper";
import ContactwithMap from '@/components/home/Map'
import { useTranslation } from "react-i18next"; // Import useTranslation for translations


const Services = () => {
  const { t } = useTranslation('services'); // Import useTranslation for translations

  return (
    <>
    <div className='text-2xl py-[28%] md:py-[11%] lg:py-[8%] 2xl:py-[6%]'>
      <Jumbotron islabel={true} title={t("hero.title")} subtitle={t("hero.subtitle")} label={t("hero.label")} opacity="bg-opacity-0" image={bg}/>
      <BrandSliderWrapper/>
      <SuperCharge/>
      <HealthCare subtitle={'For Health care Providers'} className={'text-[#02325A]'} data={healths} />
      <HealthCare subtitle={'For Suppliers'} className={'text-blue-blue'} data={Suppliers}/>
      <Financial/>
      <MinHero/>
    </div>   
    <ContactwithMap/> 
    </>
  )
}

export default Services