/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unescaped-entities */
import React from "react";
import ImpactCard from "../cards/ImpactCard";
import { impactDb } from "@/db/index";
import ribbon from "../../assets/images/wealth_platform_ribbon 1.png";
import { useTranslation } from "react-i18next"; // Import useTranslation for translations

const Impact = () => {
  const { t } = useTranslation("about"); // Import useTranslation for translations

  return (
    <div className=" impact w-full md:bg-cover md:bg-no-repeat mb-28" style={{ backgroundImage: `url(${ribbon})` }}>
      <div className="bg-transparent lg:w-[1193px] mx-auto lg:h-[800.94px] pt-28">
        {/* Header Section */}
        <div className="text-center mb-4">
            <h2 className="font-k2d font-semibold text-[30px] mb-2 border-2 bg-[#E5E5EA] text-secondary-300 rounded-full inline-block px-4 py-2">
            {t("impact.title")}
            </h2>
          <h3 className="text-primary-300 text-center lg:text-2xl font-k2d mt-4 font-semibold p-4 lg:p-8">
            {t("impact.desc")}
          </h3>
        </div>

        {/* Impact Card*/}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="lg:h-[500px]">
            <ImpactCard
              key={impactDb[0].id}
              imageSrc={impactDb[0].imageSrc}
              altText={t(impactDb[0].altText)}
              title={t(impactDb[0].title)}
            />
          </div>

          {/* Second Card (aligned to baseline) */}
          <div className="flex flex-col lg:justify-end lg:h-[500px]">
            <ImpactCard
              key={impactDb[1].id}
              imageSrc={impactDb[1].imageSrc}
              altText={t(impactDb[1].altText)}
              title={t(impactDb[1].title)}
              className="self-end" 
            />
          </div>

          {/* Third Card (normal position) */}
          <div className="lg:h-[500px]">
            <ImpactCard
              key={impactDb[2].id}
              imageSrc={impactDb[2].imageSrc}
              title={t(impactDb[2].title)}
              altText={t(impactDb[2].altText)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Impact;
