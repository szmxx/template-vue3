import { createI18n } from 'vue-i18n'
import { getExpiringStorage, setExpiringStorage } from '@/utils/storage'

// 定义支持的语言类型
export type LocaleKey = 'zh-CN' | 'en-US'

// 定义语言包类型（支持动态结构）
export interface MessageSchema {
  [k: string]: any
}

export const DEFAULT_LANGUAGE: LocaleKey = 'zh-CN'

// 创建i18n实例（仅初始化基本配置，不预加载语言包）
const i18n = createI18n({
  legacy: false,
  locale: '',
  fallbackLocale: 'zh-CN',
})

// 设置语言包到i18n实例

// 动态加载语言包的函数
async function loadLocaleMessages(locale: LocaleKey) {
  try {
    // 根据语言动态导入对应的语言包
    const messages = await import(`./lang/${locale}/index.ts`)
    // 设置语言包到i18n实例
    i18n.global.setLocaleMessage(locale, messages.default)
  }
  catch (error) {
    console.error(`Failed to load language package: ${locale}`, error)
    throw error
  }
}

// 设置当前语言
function setI18nLanguage(locale: LocaleKey) {
  i18n.global.locale.value = locale
  // 设置HTML文档的lang属性
  document.querySelector('html')?.setAttribute('lang', locale)
  setExpiringStorage('language', locale)
}

// 加载语言包并设置语言
export async function loadLanguageAsync(locale: LocaleKey) {
  // 如果语言包已经加载过，直接设置语言
  if (i18n.global.availableLocales.includes(locale)) {
    setI18nLanguage(locale)
    return Promise.resolve()
  }

  // 动态加载语言包
  try {
    await loadLocaleMessages(locale)
    setI18nLanguage(locale)
  }
  catch (error) {
    console.error(`Failed to load language package: ${locale}`, error)
    throw error
  }
}

export async function initLang() {
  const language = getExpiringStorage('language', DEFAULT_LANGUAGE)
  await loadLanguageAsync(language)
}

export default i18n
