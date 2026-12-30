import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import '@/assets/design/header.css'
import { homeImages } from '@/assets/images/homeImages'
import { isShopLive, shopUrl } from '@/lib/shop'
import { PRODUCT_PAGE_PATHS } from '@/pages/products/productRoutes'
import { LANGUAGES, type Language } from '@/i18n'
import { splitLangPath, useLangPath, withLang } from '@/i18n/routing'

const NAV_KEYS = ['company', 'products', 'catalog', 'tech'] as const

const PRODUCT_SUB_ITEMS = [
  { key: 'ferrofluid', to: PRODUCT_PAGE_PATHS.ferrofluid },
  { key: 'feedthrough', to: PRODUCT_PAGE_PATHS.feedthrough },
  { key: 'magoil', to: PRODUCT_PAGE_PATHS.magoil },
  { key: 'magnet', to: PRODUCT_PAGE_PATHS.magnet },
  { key: 'piezoInk', to: PRODUCT_PAGE_PATHS.piezoInk },
  { key: 'education', to: PRODUCT_PAGE_PATHS.education },
  { key: 'display', to: PRODUCT_PAGE_PATHS.display },
] as const

/* 2026-10-10: 국기 대신 각 언어 이름(글자)으로. 국기는 나라 표시라 언어와 맞지 않고,
   중국어에 중화인민공화국 국기를 쓰면 대만 고객(대만 광고 운영 중)에게 민감하다.
   예전엔 중국 국기가 cover 로 잘려 별이 안 보이는 문제도 있었다. */
const LANG_META: Record<Language, { label: string }> = {
  ko: { label: '한국어' },
  en: { label: 'English' },
  zh: { label: '中文' },
}

const PRODUCT_PAGE_PATH_LIST = Object.values(PRODUCT_PAGE_PATHS)

function ShopIcon() {
  return (
    <svg className="home-header__shop-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M5 8h14l1 12H4L5 8Zm4 0V6a3 3 0 0 1 6 0v2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Header() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation('header')
  const [companyOpen, setCompanyOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const lp = useLangPath()
  const { path: barePath } = splitLangPath(pathname)
  const isProductPage = PRODUCT_PAGE_PATH_LIST.includes(barePath)
  const currentLang = i18n.language as Language
  const shopLive = isShopLive(currentLang)

  const goToTop = () => {
    setCompanyOpen(false)
    setMobileOpen(false)
    if (barePath === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate(lp('/'))
  }

  const goToCompany = () => {
    setCompanyOpen(false)
    setMobileOpen(false)
    navigate(lp('/company'))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToSection = (sectionId: string) => {
    setProductsOpen(false)
    setMobileOpen(false)
    navigate(`${lp('/')}#${sectionId}`)
    if (barePath === '/') {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }

  /* 언어 전환은 주소를 바꾸는 것으로 처리한다. 같은 화면의 그 언어판 주소로
     이동하면 Layout이 주소를 보고 언어를 맞춘다 — 그래야 지금 보는 페이지의
     영문/중문 주소가 실제로 존재하고, 공유·즐겨찾기·검색 색인이 가능해진다. */
  const changeLanguage = (lang: Language) => {
    navigate(withLang(lang, barePath))
  }

  return (
    <header className="home-header">
      <div className="home-header__border" />
      <div className="home-header__bg" />
      <div className="home-header__inner">
        <Link to={lp('/')} className="home-header__left" aria-label={t('ariaHome')}>
          {/* 회사 원본 로고(심볼 + MAGRON + Specialized magnetic material) 한 장. 2026-12-30 지시.
              예전에는 심볼 그림 + 웹 글씨(Archivo Black) + "Ferrofluid" 문구였다. */}
          <img
            className="home-header__logo-img"
            src={homeImages.logo}
            alt="MAGRON Specialized magnetic material"
            width={1530}
            height={330}
          />
        </Link>

        <nav className="home-header__nav" aria-label={t('nav.products')}>
          <button
            type="button"
            className={`home-header__nav-item home-header__nav-item--link${barePath === '/' ? ' home-header__nav-item--active' : ''}`}
            onClick={goToTop}
          >
            {t('nav.home')}
          </button>
          {NAV_KEYS.map((key) =>
            key === 'company' ? (
              <div
                key={key}
                className="home-header__nav-dropdown"
                onMouseEnter={() => setCompanyOpen(true)}
                onMouseLeave={() => setCompanyOpen(false)}
              >
                <button
                  type="button"
                  className={`home-header__nav-item home-header__nav-item--trigger${companyOpen || barePath === '/company' ? ' home-header__nav-item--active' : ''}`}
                  aria-expanded={companyOpen}
                  aria-haspopup="true"
                  onClick={goToCompany}
                >
                  {t('nav.company')}
                </button>
                {companyOpen && (
                  <div className="home-header__dropdown">
                    <ul className="home-header__dropdown-list">
                      <li>
                        <button
                          type="button"
                          className="home-header__dropdown-item"
                          onClick={goToCompany}
                        >
                          {t('companyMenu.info')}
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            ) : key === 'products' ? (
              <div
                key={key}
                className="home-header__nav-dropdown"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button
                  type="button"
                  className={`home-header__nav-item home-header__nav-item--trigger${productsOpen || isProductPage ? ' home-header__nav-item--active' : ''}`}
                  aria-expanded={productsOpen}
                  aria-haspopup="true"
                  onClick={() => goToSection('product-info')}
                >
                  {t('nav.products')}
                </button>
                {productsOpen && (
                  <div className="home-header__dropdown">
                    <ul className="home-header__dropdown-list home-header__dropdown-list--wide">
                      {PRODUCT_SUB_ITEMS.map((subItem) => (
                        <li key={subItem.key}>
                          <Link
                            to={lp(subItem.to)}
                            className="home-header__dropdown-item"
                            onClick={() => setProductsOpen(false)}
                          >
                            {t(`productMenu.${subItem.key}`)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : key === 'catalog' ? (
              <button
                key={key}
                type="button"
                className="home-header__nav-item home-header__nav-item--link"
                onClick={() => goToSection('products')}
              >
                {t('nav.catalog')}
              </button>
            ) : (
              <Link
                key={key}
                to={lp('/tech')}
                className={`home-header__nav-item home-header__nav-item--link${barePath === '/tech' ? ' home-header__nav-item--active' : ''}`}
              >
                {t('nav.tech')}
              </Link>
            ),
          )}
        </nav>

        <div className="home-header__right">
          <div className="home-header__lang">
            {LANGUAGES.map((lang) => {
              const meta = LANG_META[lang]
              return (
                <button
                  key={lang}
                  type="button"
                  className={`home-header__lang-group${currentLang === lang ? ' home-header__lang-group--active' : ''}`}
                  onClick={() => changeLanguage(lang)}
                  aria-pressed={currentLang === lang}
                >
                  <span className="home-header__lang-label" lang={lang}>
                    {meta.label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* 휴대폰 전용: 글자 셋을 나열하면 375px 헤더에 안 들어가서(메뉴 버튼이 화면 밖으로
              밀림) "🌐 현재 언어 ▾" 버튼 하나만 두고 누르면 목록을 펼친다. */}
          <div className="home-header__lang-mobile">
            <button
              type="button"
              className="home-header__lang-toggle"
              aria-haspopup="true"
              aria-expanded={langMenuOpen}
              onClick={() => setLangMenuOpen((open) => !open)}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
                <path
                  d="M1.5 8h13M8 1.5c1.8 2 2.6 4.1 2.6 6.5S9.8 12.5 8 14.5M8 1.5C6.2 3.5 5.4 5.6 5.4 8s.8 4.5 2.6 6.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
              <span lang={currentLang}>{LANG_META[currentLang]?.label ?? LANG_META.ko.label}</span>
              <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true">
                <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            {langMenuOpen && (
              <>
                <button
                  type="button"
                  className="home-header__lang-menu-backdrop"
                  aria-label={t('langMenuClose')}
                  onClick={() => setLangMenuOpen(false)}
                />
                <ul className="home-header__lang-menu" role="menu">
                  {LANGUAGES.map((lang) => (
                    <li key={lang} role="none">
                      <button
                        type="button"
                        role="menuitemradio"
                        aria-checked={currentLang === lang}
                        className={`home-header__lang-menu-item${currentLang === lang ? ' home-header__lang-menu-item--active' : ''}`}
                        lang={lang}
                        onClick={() => {
                          setLangMenuOpen(false)
                          changeLanguage(lang)
                        }}
                      >
                        {LANG_META[lang].label}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <a
            className={`home-header__shop${shopLive ? ' home-header__shop--live' : ''}`}
            href={shopUrl(currentLang)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {shopLive && <ShopIcon />}
            <span className="home-header__shop-text">{t('shop')}</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className={`home-header__burger${mobileOpen ? ' home-header__burger--open' : ''}`}
          aria-label={mobileOpen ? t('nav.home') : t('nav.products')}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <button
            type="button"
            className="home-header__mobile-overlay"
            aria-label={t('nav.home')}
            onClick={() => setMobileOpen(false)}
          />
          <nav className="home-header__mobile" aria-label={t('nav.products')}>
            <button type="button" className="home-header__mobile-item" onClick={goToTop}>
              {t('nav.home')}
            </button>
            <button type="button" className="home-header__mobile-item" onClick={goToCompany}>
              {t('nav.company')}
            </button>
            <button
              type="button"
              className="home-header__mobile-item"
              onClick={() => goToSection('product-info')}
            >
              {t('nav.products')}
            </button>
            <div className="home-header__mobile-sub">
              {PRODUCT_SUB_ITEMS.map((subItem) => (
                <Link
                  key={subItem.key}
                  to={lp(subItem.to)}
                  className="home-header__mobile-subitem"
                  onClick={() => setMobileOpen(false)}
                >
                  {t(`productMenu.${subItem.key}`)}
                </Link>
              ))}
            </div>
            <button
              type="button"
              className="home-header__mobile-item"
              onClick={() => goToSection('products')}
            >
              {t('nav.catalog')}
            </button>
            <Link
              to={lp('/tech')}
              className="home-header__mobile-item"
              onClick={() => setMobileOpen(false)}
            >
              {t('nav.tech')}
            </Link>

            <div className="home-header__mobile-divider" />

            <div className="home-header__mobile-lang">
              {LANGUAGES.map((lang) => {
                const meta = LANG_META[lang]
                return (
                  <button
                    key={lang}
                    type="button"
                    className={`home-header__lang-group${currentLang === lang ? ' home-header__lang-group--active' : ''}`}
                    onClick={() => changeLanguage(lang)}
                    aria-pressed={currentLang === lang}
                  >
                    <span className="home-header__lang-label" lang={lang}>
                      {meta.label}
                    </span>
                  </button>
                )
              })}
            </div>

            <a
              className={`home-header__mobile-shop${shopLive ? ' home-header__shop--live' : ''}`}
              href={shopUrl(currentLang)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              {shopLive && <ShopIcon />}
              {t('shop')}
            </a>
          </nav>
        </>
      )}
    </header>
  )
}
