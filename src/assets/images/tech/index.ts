import activeGasTgaData from './active-gas-tga-data.webp'
import inertGasTgaData from './inert-gas-tga-data.webp'
import koptriVaporPressureReport from './koptri-vapor-pressure-report.webp'
import mffMOverview from './mff-m-overview.webp'
import oledRobotSealGuideEn from './oled-robot-seal-training-guide-en.webp'
import oledRobotSealGuideKr from './oled-robot-seal-training-guide-kr.webp'
import oledRobotSealGuideZh from './oled-robot-seal-training-guide-zh.webp'
import productBrochure from './product-brochure.webp'
import vaporPressureNote from './vapor-pressure-note.webp'
import whatIsFerrofluidEn from './what-is-ferrofluid-en.webp'
import whatIsFerrofluidKr from './what-is-ferrofluid-kr.webp'
import whatIsFerrofluidZh from './what-is-ferrofluid-zh.webp'

/**
 * Covers pre-rendered from each PDF's first page by
 * `scripts/capture-tech-covers.mjs`, keyed by the PDF's filename slug.
 *
 * Rendering them at build time keeps the cards from waiting on a client-side
 * pdf.js pass over a remote PDF. A document with no entry here still falls back
 * to that live render, so a freshly uploaded PDF is never coverless — re-run the
 * script and add it here to make it instant.
 */
const techCovers: Record<string, string> = {
  'active-gas-tga-data': activeGasTgaData,
  'inert-gas-tga-data': inertGasTgaData,
  'koptri-vapor-pressure-report': koptriVaporPressureReport,
  'mff-m-overview': mffMOverview,
  'oled-robot-seal-training-guide-kr': oledRobotSealGuideKr,
  'oled-robot-seal-training-guide-en': oledRobotSealGuideEn,
  'oled-robot-seal-training-guide-zh': oledRobotSealGuideZh,
  'product-brochure': productBrochure,
  'vapor-pressure-note': vaporPressureNote,
  'what-is-ferrofluid-kr': whatIsFerrofluidKr,
  'what-is-ferrofluid-en': whatIsFerrofluidEn,
  'what-is-ferrofluid-zh': whatIsFerrofluidZh,
}

/** "…/Active%20Gas%20TGA%20Data.pdf" -> "active-gas-tga-data" */
function slugFromPdfUrl(pdfUrl: string): string {
  const filename = pdfUrl.split('/').pop() ?? ''
  return decodeURIComponent(filename.replace(/\.pdf$/i, ''))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** The pre-rendered cover for `pdfUrl`, or null if it hasn't been captured yet. */
export function getTechCover(pdfUrl: string): string | null {
  if (!pdfUrl) return null
  const slug = slugFromPdfUrl(pdfUrl)
  return techCovers[slug] ?? revisedCovers[`./${slug}.webp`] ?? null
}

/* 언어별 새 판 표지: -202611(11/7 제작본, 12/5 게시)·-202612(12/18~21 개정본). PDF 첫 장을 460px 로 찍어 둔 것. */
const revisedCovers = import.meta.glob<string>(['./*-202611.webp', './*-202612.webp'], {
  eager: true,
  import: 'default',
})
