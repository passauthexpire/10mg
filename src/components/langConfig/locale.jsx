import Cookies from "js-cookie";
import { defaultLocale, languages } from "./languages";

const COOKIE_NAME = "LANG_LOCALE";

export function getUserLocale() {
  return Cookies.get(COOKIE_NAME) || defaultLocale;
}

export function setUserLocale(locale) {
  Cookies.set(COOKIE_NAME, locale, { expires: 365 }); // 1-year expiration
}

export const getLocaleName = (localeCode) => {
  const language = languages.find((lang) => lang.code === localeCode);
  return language ? language.name : null; 
};
