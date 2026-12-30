import type { Language } from '@/i18n'

/* 새 쇼핑몰 버튼·상품 띠를 보여 줄 언어. 영문 몰은 PayPal 연결 뒤 공개하므로
   그때 'en', 'zh'를 추가한다. 빠진 언어는 예전 버튼과 예전 링크를 쓴다. (2026-12-30) */
const SHOP_LIVE: readonly Language[] = ['ko']
export const isShopLive = (lang: Language) => SHOP_LIVE.includes(lang)

/* 카페24 쇼핑몰 주소. 중국어 몰(/shop3)은 아직 예시 화면이라 영문 몰로 보낸다. */
export const SHOP_URL: Record<Language, string> = {
  ko: 'https://www.ferrofluidshop.com/',
  en: 'https://magron1.cafe24.com/shop2/',
  zh: 'https://magron1.cafe24.com/shop2/',
}

export const shopUrl = (lang: Language) => (isShopLive(lang) ? SHOP_URL[lang] : SHOP_URL.ko)

const BASE = { ko: 'https://www.ferrofluidshop.com', en: 'https://magron1.cafe24.com/shop2', zh: 'https://magron1.cafe24.com/shop2' } as const

export const shopProductUrl = (lang: Language, no: number) =>
  `${BASE[lang]}/product/detail.html?product_no=${no}`
