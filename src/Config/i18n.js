// to Have Multilingual Pages
// npm install i18next@23.16.8 react-i18next@14.1.3

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// English
import enHome from "../Locales/en/home.json";
import enAbout from "../Locales/en/about.json";
import enContact from "../Locales/en/contact.json";
import enFAQs from "../Locales/en/faqs.json";
import enAI from "../Locales/en/ai.json";
import enCommon from "../Locales/en/common.json";
import enAuth from "../Locales/en/auth.json";

// Persian
import faHome from "../Locales/fa/home.json";
import faAbout from "../Locales/fa/about.json";
import faContact from "../Locales/fa/contact.json";
import faFAQs from "../Locales/fa/faqs.json";
import faAI from "../Locales/fa/ai.json";
import faCommon from "../Locales/fa/common.json";
import faAuth from "../Locales/fa/auth.json";

// Turkish
import trHome from "../Locales/tr/home.json";
import trAbout from "../Locales/tr/about.json";
import trContact from "../Locales/tr/contact.json";
import trFAQs from "../Locales/tr/faqs.json";
import trAI from "../Locales/tr/ai.json";
import trCommon from "../Locales/tr/common.json";
import trAuth from "../Locales/tr/auth.json";

// Russian
import ruHome from "../Locales/ru/home.json";
import ruAbout from "../Locales/ru/about.json";
import ruContact from "../Locales/ru/contact.json";
import ruFAQs from "../Locales/ru/faqs.json";
import ruAI from "../Locales/ru/ai.json";
import ruCommon from "../Locales/ru/common.json";
import ruAuth from "../Locales/ru/auth.json";

// Get the user's previously selected language from localStorage.
// If no language is saved, use English as the default.
const savedLanguage = localStorage.getItem("language") || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        home: enHome,
        about: enAbout,
        contact: enContact,
        faqs: enFAQs,
        ai: enAI,
        common: enCommon,
        auth: enAuth,
      },
    },

    fa: {
      translation: {
        home: faHome,
        about: faAbout,
        contact: faContact,
        faqs: faFAQs,
        ai: faAI,
        common: faCommon,
        auth: faAuth,
      },
    },

    tr: {
      translation: {
        home: trHome,
        about: trAbout,
        contact: trContact,
        faqs: trFAQs,
        ai: trAI,
        common: trCommon,
        auth: trAuth,
      },
    },

    ru: {
      translation: {
        home: ruHome,
        about: ruAbout,
        contact: ruContact,
        faqs: ruFAQs,
        ai: ruAI,
        common: ruCommon,
        auth: ruAuth,
      },
    },
  },

  lng: savedLanguage, // Load the user's saved language.
  fallbackLng: "en", // Use English if a translation is missing.

  interpolation: {
    escapeValue: false, // Disable HTML escaping because React handles it automatically.
  },
});

export default i18n;
