/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import i18n, { type BackendModule } from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import { convertDetectedLanguage } from './languages'

type LocaleModule = {
  default: {
    translation: Record<string, string>
  }
}

export const localeLoaders = {
  en: () => import('./locales/en.json') as Promise<LocaleModule>,
  zhCN: () => import('./locales/zh.json') as Promise<LocaleModule>,
  fr: () => import('./locales/fr.json') as Promise<LocaleModule>,
  ru: () => import('./locales/ru.json') as Promise<LocaleModule>,
  ja: () => import('./locales/ja.json') as Promise<LocaleModule>,
  vi: () => import('./locales/vi.json') as Promise<LocaleModule>,
  zhTW: () => import('./locales/zh-TW.json') as Promise<LocaleModule>,
} as const

type SupportedLocale = keyof typeof localeLoaders

const lazyLocaleBackend: BackendModule = {
  type: 'backend',
  init() {},
  read(language, _namespace, callback) {
    const loader =
      localeLoaders[language as SupportedLocale] ?? localeLoaders.en
    void (async () => {
      try {
        const mod = await loader()
        callback(null, mod.default.translation)
      } catch (error: unknown) {
        callback(
          error instanceof Error ? error : new Error(String(error)),
          false
        )
      }
    })()
  },
}

export const i18nReady: Promise<unknown> = i18n
  .use(lazyLocaleBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: false,
    supportedLngs: ['en', 'zhCN', 'fr', 'ru', 'ja', 'vi', 'zhTW'],
    load: 'currentOnly',
    nsSeparator: false, // Allow literal colons in keys (e.g., URLs, labels)
    debug: import.meta.env.DEV,
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      // Browsers report `zh-CN`/`zh-TW`/`zh`; map them onto our `zhCN`/`zhTW`
      // codes (non-Chinese codes pass through for normal supportedLngs matching).
      convertDetectedLanguage,
    },
  })

export default i18n
