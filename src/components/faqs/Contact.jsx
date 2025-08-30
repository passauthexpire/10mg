import React from "react";
import Whatsapp from "../../assets/icons/whatsapp2.png";
import Email from "../../assets/icons/email.png";
import { useTranslation } from "react-i18next"; // Import useTranslation for translations
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { t } = useTranslation("faq"); // Specify the 'faq' namespace as used in the i18n.js file
  const { locale } = useLanguage();
  return (
    <div className="w-[74%] mx-auto flex flex-col justify-center items-center gap-16 md:gap-24 pb-20">
      <div className="text-center w-[330px] md:w-[678px] font-k2d flex flex-col justify-center space-y-1.5">
        <h3 className="text-xl md:text-3xl font-semibold text-primary-300">
          {t("faq.content.contact")}
        </h3>
        <p className="font-medium text-base md:text-xl">
          {t("faq.content.description")}
        </p>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-center w-[936px] gap-16 md:gap-14 lg:gap-[94px]">
        <div className="w-[330px] md:w-[320px] lg:w-[420px] h-[392.7px] rounded-xl shadow-customG flex flex-col justify-center items-center gap-6">
          <img src={Whatsapp} className="w-[157px] h-[157px]" loading="lazy" />
          <div className="space-y-1.5 text-center">
            <h3 className="font-k2d font-medium text-2xl text-primary-300 ">
              Whatsapp
            </h3>
          </div>
          <a
            href="https://wa.link/ze1x8b"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className={`bg-primary-100 rounded-full text-light-blue-200 ${
                locale === "fr" ? "w-[150px]" : "w-[132.5px]"
              }  h-[32.12px] text-[11.24px]`}
            >
              {t("faq.content.whatsappM")}
            </button>
          </a>
        </div>
        <div className="w-[330px] lg:w-[420px] h-[392.7px] rounded-xl shadow-customG flex flex-col justify-center items-center gap-6">
          <img src={Email} className="w-[157px] h-[157px]" loading="lazy" />
          <div className="space-y-1.5 text-center">
            <h3 className="font-k2d font-medium text-2xl text-primary-300">
              Email
            </h3>
          </div>
          <a
            href="mailto:info@10mg.co.uk"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className={`bg-primary-100 rounded-full text-light-blue-200 ${
                locale === "fr" ? "w-[150px]" : "w-[132.5px]"
              }  h-[32.12px] text-[11.24px]`}
            >
              {t("faq.content.emailM")}
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
