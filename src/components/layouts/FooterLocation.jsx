import React, { useState, useEffect } from "react";
import { footerLocationDb } from "@/db/index";
import map from "../../assets/icons/map-pin.png";
import { useTranslation } from "react-i18next";

const FooterLocation = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const { t } = useTranslation();  

  const handleHover = (id) => {
    setHoveredId(id);
  };

  // useEffect(() => {
  //   if (hoveredId !== null) {
  //     console.log(`Hovering over country with ID: ${hoveredId}`);
  //   }
  // }, [hoveredId]);

  const hoveredCountry = footerLocationDb.find(
    (location) => location.id === hoveredId
  );

  return (
    <div className="py-2">
      <div className="flex justify-center items-center text-slate-800 h-16 py-2">
        {hoveredCountry ? (
          <h3 className="text-sm md:text-lg lg:text-2xl text-center">
            <b className="text-sm md:text-lg lg:text-2xl">
              {t(hoveredCountry.city)}:{" "}
            </b>{" "}
            {t(hoveredCountry.address)}
          </h3>
        ) : (
          <p className="text-lg text-slate-300">
            {t('footer.location.placeholder')}
          </p>
        )}
      </div>

      <div className="flex items-center lg:px-16">
        <img src={map} alt="Map Icon" className="hidden md:block mr-8" />
        <div className="w-full flex justify-around lg:justify-between items-center">
          {footerLocationDb.map((location) => (
            <div
              key={location.id}
              className="cursor-pointer"
              onMouseEnter={() => handleHover(location.id)}
              onMouseLeave={() => handleHover(null)}
            >
              <h1 className="text-sm md:text-2xl text-secondary-200 font-semibold">
                {t(location.country)} {/* Translate country name */}
              </h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FooterLocation;
