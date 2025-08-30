// import i18n from 'i18next';
// import { initReactI18next } from 'react-i18next';

// import en from '../langConfig/translations/home/en.json';
// import fr from '../langConfig/translations/home/fr.json';
// import pcm from '../langConfig/translations/home/pcm.json';
// import es from '../langConfig/translations/home/es.json';


// i18n
//   .use(initReactI18next)
//   .init({
//     resources: {
//       en: { translation: en },
//       fr: { translation: fr },
//       pcm: { translation: pcm },
//       es: { translation: es },
//     },
//     lng: 'en', // default language
//     fallbackLng: 'en', // fallback language if a translation is missing
//     interpolation: {
//       escapeValue: false, // react already safes from xss
//     },
//   });

// export default i18n;


import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translations for different namespaces (home, faq)
import enHome from '../langConfig/translations/home/en.json';
import frHome from '../langConfig/translations/home/fr.json';
import pcmHome from '../langConfig/translations/home/pcm.json';
import esHome from '../langConfig/translations/home/es.json';

import enAbt from '../langConfig/translations/about/en.json';
import frAbt from '../langConfig/translations/about/fr.json';
import esAbt from '../langConfig/translations/about/es.json';
import pcmAbt from '../langConfig/translations/about/pcm.json';

import enSer from '../langConfig/translations/services/en.json';
import frSer from '../langConfig/translations/services/fr.json';
import esSer from '../langConfig/translations/services/es.json';
import pcmSer from '../langConfig/translations/services/pcm.json';

import enFaq from '../langConfig/translations/faqs/en.json';
import frFaq from '../langConfig/translations/faqs/fr.json';
import esFaq from '../langConfig/translations/faqs/es.json';
import pcmFaq from '../langConfig/translations/faqs/pcm.json';


import enCar from '../langConfig/translations/careers/en.json';
import frCar from '../langConfig/translations/careers/fr.json';
import esCar from '../langConfig/translations/careers/es.json';
import pcmCar from '../langConfig/translations/careers/pcm.json';



i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        home: enHome,
        faq: enFaq,
        about: enAbt,
        services: enSer,
        careers: enCar,
      },
      fr: {
        home: frHome,
        faq: frFaq,
        about: frAbt,
        services: frSer,
        careers: frCar,
      },
      es: {
        home: esHome,
        faq: esFaq,
        about: esAbt,
        services: esSer,
        careers: esCar,
      },
      pcm: {
        home: pcmHome,
        faq: pcmFaq,
        about: pcmAbt,
        services: pcmSer,
        careers: pcmCar,
      },
      
    },
    lng: 'en', // default language
    fallbackLng: 'en', // fallback language if a translation is missing
    ns: ['home', 'faq', 'about', 'services', 'careers'], // Declare namespaces
    defaultNS: 'home', // Set default namespace
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
