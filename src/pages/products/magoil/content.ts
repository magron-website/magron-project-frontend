/* ==========================================================================
   DAIWA MAGSEALED — 릴 수리용 자성유체 (MAG OIL)
   Images cropped from the original catalogue (magoil_1 ~ magoil_4);
   descriptions are written separately from the images.
   ========================================================================== */

import heroReel from '@/assets/images/magoil/magoil_1.avif'
import premiumDisplayCase from '@/assets/images/magoil/crops/premium-display-case.webp'
import premiumGiftBox from '@/assets/images/magoil/crops/premium-gift-box.webp'
import sealPrincipleDiagram from '@/assets/images/magoil/crops/seal-principle-diagram.png'
import sealStep1 from '@/assets/images/magoil/crops/seal-step-1.png'
import sealStep2 from '@/assets/images/magoil/crops/seal-step-2.png'
import sealStep3 from '@/assets/images/magoil/crops/seal-step-3.png'
import internalCrossSection from '@/assets/images/magoil/crops/internal-crosssection.png'
import internalCutaway from '@/assets/images/magoil/crops/internal-cutaway.png'

/** 아마존 미국 판매 페이지 — 버튼은 영문 화면에만 둔다. */
export const AMAZON_US_URL = 'https://www.amazon.com/dp/B0BSTYXPCS'

export {
  heroReel,
  sealPrincipleDiagram,
  internalCrossSection,
  internalCutaway,
}

/** Image lists — captions/text live in the `magoil` i18n namespace, zipped by index. */
export const PACKAGE_IMAGES = [premiumDisplayCase, premiumGiftBox] as const
export const SEAL_STEP_IMAGES = [sealStep1, sealStep2, sealStep3] as const
