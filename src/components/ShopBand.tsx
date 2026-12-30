import { useTranslation } from 'react-i18next'
import { LANGUAGES, type Language } from '@/i18n'
import { SHOP_URL, isShopLive, shopProductUrl } from '@/lib/shop'
import kitDiy from '@/assets/images/shop/kit-diy.webp'
import kitDisplay from '@/assets/images/shop/kit-display.webp'
import education from '@/assets/images/shop/education.webp'
import '@/assets/design/shop-band.css'

/* 가격은 쇼핑몰(카페24)에서 자동으로 오지 않는다. 쇼핑몰 가격을 바꾸면 여기도 고칠 것. */
const ITEMS = [
  { no: 24, key: 'kitDiy', image: kitDiy, krw: '17,900원', usd: 'US$12.39' },
  { no: 17, key: 'kitDisplay', image: kitDisplay, krw: '13,000원', usd: 'US$9.00' },
  { no: 19, key: 'education', image: education, krw: '14,000원', usd: 'US$9.69' },
] as const

/** 홈 제품 정보 아래 온라인 쇼핑몰 안내 띠 (2026-12-30) */
export default function ShopBand() {
  const { t, i18n } = useTranslation('home')
  const lang: Language = (LANGUAGES as readonly string[]).includes(i18n.language)
    ? (i18n.language as Language)
    : 'ko'

  if (!isShopLive(lang)) return null

  return (
    <section className="shop-band" aria-labelledby="shop-band-title">
      <div className="shop-band__box">
        <div className="shop-band__text">
          <h2 id="shop-band-title" className="shop-band__title">
            {t('shopBand.title')}
          </h2>
          <p className="shop-band__lead">{t('shopBand.lead')}</p>
        </div>
        <ul className="shop-band__items">
          {ITEMS.map((item) => (
            <li key={item.no}>
              <a
                className="shop-band__item"
                href={shopProductUrl(lang, item.no)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={item.image} alt="" width={64} height={64} loading="lazy" />
                <span>
                  {t(`shopBand.${item.key}`)}
                  <b>{lang === 'ko' ? item.krw : item.usd}</b>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          className="shop-band__button"
          href={SHOP_URL[lang]}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('shopBand.button')}
        </a>
      </div>
    </section>
  )
}
