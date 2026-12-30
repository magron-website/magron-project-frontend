import type { Language } from '@/i18n'

/* 카페24 쇼핑몰 주소. 중국어 몰(/shop3)은 아직 예시 화면이라 영문 몰로 보낸다. */
export const SHOP_URL: Record<Language, string> = {
  ko: 'https://www.ferrofluidshop.com/',
  en: 'https://magron1.cafe24.com/shop2/',
  zh: 'https://magron1.cafe24.com/shop2/',
}

const BASE = { ko: 'https://www.ferrofluidshop.com', en: 'https://magron1.cafe24.com/shop2', zh: 'https://magron1.cafe24.com/shop2' } as const

export const shopProductUrl = (lang: Language, no: number) =>
  `${BASE[lang]}/product/detail.html?product_no=${no}`
