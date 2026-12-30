import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { splitLangPath } from '@/i18n/routing'
import '@/assets/design/home.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ChatbotFloater from '@/components/ChatbotFloater'
import { useSeoMeta } from '@/seo/useSeoMeta'
import { useJsonLd } from '@/seo/useJsonLd'
import { LAST_UPDATED, LAST_UPDATED_LABEL } from '@/seo/lastUpdated'
import { trackPageView } from '@/lib/analytics'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const { i18n } = useTranslation()
  const { lang, path } = splitLangPath(pathname)
  const isHome = path === '/'

  /* 주소가 화면 언어의 기준이다. /en/tech 로 직접 들어오거나 뒤로가기를 눌러도
     주소만 보고 언어가 맞춰지므로, 저장된 값과 어긋날 일이 없다. */
  useEffect(() => {
    if (i18n.language !== lang) void i18n.changeLanguage(lang)
  }, [lang, i18n])

  useSeoMeta(path, lang)
  /* 화면별 Product·FAQPage·BreadcrumbList. index.html 의 Organization·WebSite 는
     사이트 전체 정보라 그대로 두고, 화면마다 달라야 하는 것만 여기서 갈아끼운다. */
  useJsonLd(path, lang)

  /* useSeoMeta 보다 뒤에 있어야 바뀐 화면의 title 이 실린다. 해시(#products) 이동은
     같은 화면이라 세지 않는다. */
  useEffect(() => {
    trackPageView()
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        /* 다른 화면에서 카탈로그 메뉴를 누르면 사진과 목록이 늦게 들어와 자리가 아래로
           밀린다(휴대폰은 700px 넘게). 3초 동안은 높이가 바뀔 때마다 다시 맞추고,
           방문자가 직접 움직이면 바로 멈춘다. (2026-12-30) */
        const align = () => target.scrollIntoView({ behavior: 'smooth' })
        align()
        const observer = new ResizeObserver(align)
        observer.observe(document.body)
        const stop = () => observer.disconnect()
        const timer = window.setTimeout(stop, 3000)
        const events = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const
        events.forEach((name) => window.addEventListener(name, stop, { passive: true }))
        return () => {
          stop()
          window.clearTimeout(timer)
          events.forEach((name) => window.removeEventListener(name, stop))
        }
      }
    }

    window.scrollTo({ top: 0, left: 0 })
  }, [pathname, hash])

  return (
    <div className={`home${isHome ? '' : ' home--page'}`}>
      <Header />
      <div className="home__content">
        <Outlet />
        {/* 홈은 섹션이 고정 좌표라 여기 두면 카탈로그와 겹친다 → 홈은 Home.tsx 의 HomeGeo 안에서 그린다 */}
        {!isHome && LAST_UPDATED[path] && (
          <p className="page-updated">
            {LAST_UPDATED_LABEL[lang]} <time dateTime={LAST_UPDATED[path]}>{LAST_UPDATED[path]}</time>
          </p>
        )}
      </div>
      <ChatbotFloater />
      {/* "마그론 앱 설치" 팝업은 2026-10-19 사용자 결정으로 뺐다. B2B 방문자가 앱으로 설치할 일이
          거의 없고 첫 방문 때 사양 표·문의 버튼을 가린다. PWA 자체(manifest·아이콘)는 그대로라
          브라우저 메뉴의 "앱 설치"는 여전히 된다. 되살리려면 InstallPrompt 를 여기 다시 넣으면 된다. */}
      <Footer />
    </div>
  )
}
