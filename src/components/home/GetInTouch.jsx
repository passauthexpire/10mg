import ContactwithMap from "./Map";
import { useTranslation } from "react-i18next"


const GetInTouch = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full">
    <div className="py-16 lg:py-28 w-full flex justify-center items-center flex-col gap-4 font-inter">
        <h3 className="font-k2d text-xl lg:text-2xl font-bold text-[#02325A] text-center">{t("cta.heading")}</h3>
        <div className="flex gap-[10px] mt-3">
            <button className="bg-primary-100 hover:bg-primary-100/70 w-40 lg:w-[180px] font-inter rounded-full hover:font-semibold py-[11px] text-white text-center">{t("cta.getStarted")}</button>
            <button className="text-black w-40 lg:w-[180px] border hover:border-secondary-300 text-center font-inter rounded-full bg-[#E5E5EA] hover:font-semibold py-[11px]">{t("cta.learn")}</button>
        </div>
    </div>

      <ContactwithMap/>
    </div>
  );
};

export default GetInTouch;
