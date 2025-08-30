import mapbg from "../../assets/images/mapbg.png";
import GoogleMap from "./GoogleMap";
import SocialLinks from "../helpers/SocialLinks";
import ContactForm from "../cards/ContactForm";
import { useTranslation } from "react-i18next";

const ContactwithMap = () => {
const { t } = useTranslation();
  return (
    <div className="bg-[#FFFFFF] h-[1140px] lg:h-[1024px] lg:min-h-[1024px] w-full flex justify-end relative mb-8 md:mb-0">
      <div className="h-full w-[50%]"></div>
      <div className="h-full lg:bg-primary-100 w-[50%] xl:w-[50%] lg:shadow-custom"></div>
      <div className="bg-white rounded-[30px] md:rounded-none xl:rounded-l-[30px] xl:rounded-r-[30px] lg:h-[780px] absolute lg:top-[13%]  xl:left-[6.5%] 2xl:left-[9%] left-0  lg:w-[100%] xl:w-[87%] 2xl:w-[82%] lg:shadow-custom flex flex-col lg:flex-row ">
        <div className="lg:w-1/2 h-[full] bg-primary-100 rounded-[30px] md:rounded-none xl:rounded-l-[30px] py-5 px-4 mx-2 md:mx-0 lg:py-0 lg:px-4 xl:px-0 flex items-center flex-col justify-center  gap-8">
          <div className="space-y-2 w-full lg:max-w-[530px] flex flex-col items-center lg:items-start justify-center text-white">
            <h1 className="font-k2d font-extrabold text-3xl lg:text-5xl">
              {t("contact.heading")}
            </h1>
            <p className="font-inter text-sm font-medium lg:max-w-[470px] md:px-14 text-center lg:text-start lg:px-0">
              {t("contact.message")}
            </p>
          </div>
          <ContactForm />
        </div>
        <div className="lg:w-1/2 py-5 lg:py-0  h-full flex justify-center items-center relative">
          <img src={mapbg} alt="mapbg" />
          <div className="w-[90%] lg:w-[80%] absolute h-[240px] lg:h-[400px] flex flex-col justify-between top-[30%] lg:top-[20%]">
            <div className="map w-full h-[174px] lg:h-[320px] rounded-[10px]">
              <GoogleMap />
            </div>
          </div>
          <div className="hidden lg:block absolute bottom-[-5%] md:bottom-0  lg:bottom-[18%] lg:right-[10%]">
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactwithMap;
