import React, { createContext, useState, useContext, useEffect } from "react";
import { useTranslation } from "react-i18next"; // Import useTranslation from react-i18next
import { languages } from "@/components/langConfig/languages";
import { getUserLocale, setUserLocale } from "@/components/langConfig/locale"; 

const LanguageContext = createContext();

// Custom hook
export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation(); // Access i18n instance from react-i18next
  const [locale, setLocale] = useState(() => getUserLocale()); // Set initial locale from cookies

  useEffect(() => {
    const savedLocale = getUserLocale();
    if (savedLocale && languages.find(lang => lang.code === savedLocale)) {
      setLocale(savedLocale);
      i18n.changeLanguage(savedLocale); // Ensure i18next uses the saved locale
    }
  }, [i18n]);

  const changeLanguage = (newLocale) => {
    setLocale(newLocale);
    i18n.changeLanguage(newLocale); // Change language in i18next
    setUserLocale(newLocale); // Persist locale in cookie
  };

  return (
    <LanguageContext.Provider value={{ locale, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
