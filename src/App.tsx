import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import Company from '@/pages/Company'
import Tech from '@/pages/Tech'
import Contact from '@/pages/Contact'
import Privacy from '@/pages/Privacy'
import SealComparison from '@/pages/SealComparison'
import TechData from '@/pages/TechData'
import MagSealGuide from '@/pages/MagSealGuide'
import { LANG_PREFIX, MAG_SEAL_GUIDE_PATH } from '@/i18n/routing'
import {
  Display,
  Education,
  Feedthrough,
  Ferrofluid,
  Magoil,
  Magnet,
  PiezoInk,
} from '@/pages/products'

/**
 * GitHub Pages serves this project under /<repo>/, so the router has to strip
 * that prefix before matching. Vite injects BASE_URL from `base` in
 * vite.config.ts, so switching to the root domain needs no change here.
 */
const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '')

/** 언어와 무관한 화면 목록. 세 언어가 똑같은 화면을 공유한다. */
function pageRoutes() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="company" element={<Company />} />
      <Route path="tech" element={<Tech />} />
      <Route path="ferrofluid" element={<Ferrofluid />} />
      <Route path="feedthrough" element={<Feedthrough />} />
      <Route path="magoil" element={<Magoil />} />
      <Route path="magnet" element={<Magnet />} />
      <Route path="education" element={<Education />} />
      <Route path="piezo-ink" element={<PiezoInk />} />
      <Route path="display" element={<Display />} />
      <Route path="contact" element={<Contact />} />
      <Route path="privacy" element={<Privacy />} />
      <Route path="seal-comparison" element={<SealComparison />} />
      <Route path="tech-data" element={<TechData />} />
    </>
  )
}

function App() {
  return (
    <BrowserRouter basename={BASENAME}>
      <Routes>
        {/* 한국어는 접두어 없이 기존 주소 그대로 (/tech …) — 쌓아둔 색인을 유지한다.
            영어·중국어는 /en, /zh 아래에 같은 화면을 그대로 붙인다.
            화면 언어는 Layout이 주소를 보고 맞춘다. */}
        <Route element={<Layout />}>
          {pageRoutes()}
          <Route path={LANG_PREFIX.en.slice(1)}>{pageRoutes()}</Route>
          <Route path={LANG_PREFIX.zh.slice(1)}>{pageRoutes()}</Route>
          {/* 영어로만 있는 가이드. 언어 버튼을 누르면 그 언어의 맥오일 화면으로 보낸다. */}
          <Route path={`/en${MAG_SEAL_GUIDE_PATH}`} element={<MagSealGuide />} />
          <Route path={MAG_SEAL_GUIDE_PATH} element={<Navigate to="/magoil" replace />} />
          <Route path={`/zh${MAG_SEAL_GUIDE_PATH}`} element={<Navigate to="/zh/magoil" replace />} />
          {/* GitHub Pages serves docs/404.html for any unmatched deep link, so
              the app boots with a path no route claims. Without this the shell
              would render blank; send those visitors to the home page. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
