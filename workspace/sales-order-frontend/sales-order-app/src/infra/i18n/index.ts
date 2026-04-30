import { initReactI18next } from 'react-i18next'
import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import ptBr from './pt-br.json'
import en from './en.json'

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        fallbackLng: 'pt-BR',
        resources: {
            'pt-BR': { translation: ptBr },
            en: { translation: en },
        },
        interpolation: {
            escapeValue: false,
        },
    })

const i18nService = Object.assign(i18n, {
    translate: (key: string): string => i18n.t(key),
})

export default i18nService
