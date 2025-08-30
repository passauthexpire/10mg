import React, { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { languages } from "./languages";
import web from "../../assets/icons/SVG (1).png";
import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
import { getLocaleName } from "./locale";
import Cookies from "js-cookie"; // Import js-cookie for handling cookies

const LanguageSwitcher = () => {
  const { locale, changeLanguage } = useLanguage();
  const COOKIE_NAME = "LANG_LOCALE";
  
  const [selectedLanguage, setSelectedLanguage] = useState(
    Cookies.get(COOKIE_NAME) || locale // Use cookies to get the stored language preference
  );
  const [localeName, setLocaleName] = useState(() => getLocaleName(selectedLanguage));
  const [isOpen, setIsOpen] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  // Update cookies and locale name when selectedLanguage changes
  useEffect(() => {
    Cookies.set(COOKIE_NAME, selectedLanguage, { expires: 365 }); // Store selected language in cookies for 1 year
    setLocaleName(getLocaleName(selectedLanguage)); // Update the locale name based on the selected language
  }, [selectedLanguage]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest(".language-switcher")) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleLanguageChange = (language) => {
    changeLanguage(language.code); // Call changeLanguage from the context
    setSelectedLanguage(language.code); // Update the selected language
    closeDropdown(); // Close the dropdown after selecting a language
  };

  const toggleDropdown = () => {
    if (isOpen) {
      closeDropdown();
    } else {
      setIsOpen(true);
      startInactivityTimer();
    }
  };

  const closeDropdown = () => {
    setIsOpen(false);
    clearTimeout(timeoutId);
  };

  const startInactivityTimer = () => {
    const id = setTimeout(() => {
      closeDropdown();
    }, 10000);
    setTimeoutId(id);
  };

  const findFlag = (code) => {
    const language = languages.find((lang) => lang.code === code);
    return language ? language.flag : null;
  };

  const flagPath = findFlag(selectedLanguage);

  return (
    <div className="relative language-switcher z-[999]">
      <div
        className="flex lg:min-w-[140px] justify-start lg:justify-between items-center cursor-pointer rounded-2xl p-2 lg:hover:bg-blue-100"
        onClick={toggleDropdown}
      >
        <div className="flex items-center">
        <img src={web} alt="web" className="w-[16px] h-[16px] hidden xl:block" />
        <div className="text-sm text-primary-200 ml-1 mr-1 hidden xl:block">
          {localeName}
        </div>
        </div>
        <div className="flex items-center">
        {flagPath && (
          <img src={flagPath} alt="" width={20} height={18} className="mx-1" />
        )}
        <div className="">
          {isOpen ? <IoChevronUpOutline /> : <IoChevronDownOutline />}
        </div>
        </div>
      </div>
      {isOpen && (
        <div className="absolute -left-0 top-full z-50 my-4 w-[180px] list-none rounded-[16px] bg-white shadow-xl">
          <ul className="py-2 font-medium mx-2" role="none">
            <div className="my-2 text-center text-xs text-primary-100">
              SELECT LANGUAGE
            </div>
            {languages.map((language) => (
              <li key={language.code}>
                <div
                  className="w-full flex cursor-pointer items-center justify-around gap-2 py-2 text-primary-200 hover:bg-gray-100"
                  onClick={() => handleLanguageChange(language)}
                >
                  <img src={language.flag} width={20} height={16} alt="flag" />
                  <p className="text-sm w-[70%]">{language.name}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
