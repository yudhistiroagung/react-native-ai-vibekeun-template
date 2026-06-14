import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from '../locales/en/common.json';
import enAuth from '../locales/en/auth.json';
import idCommon from '../locales/id/common.json';
import idAuth from '../locales/id/auth.json';

const resources = {
  en: {
    common: enCommon,
    auth: enAuth,
  },
  id: {
    common: idCommon,
    auth: idAuth,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already safes from xss
    },
    ns: ['common', 'auth'],
    defaultNS: 'common',
  });

export default i18n;
