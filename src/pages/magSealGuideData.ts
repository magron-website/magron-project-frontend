import amount from '@/assets/images/magoil/guide/amount.webp'
import applyBearing from '@/assets/images/magoil/guide/apply-bearing.webp'
import applyLineRoller from '@/assets/images/magoil/guide/apply-line-roller.webp'
import applyShaftSeal from '@/assets/images/magoil/guide/apply-shaft-seal.webp'
import shaftSeal from '@/assets/images/magoil/guide/shaft-seal.webp'
import wipeSeal from '@/assets/images/magoil/guide/wipe-seal.webp'

/**
 * 영문 전용 교체 가이드(/en/daiwa-mag-seal-oil-replacement)의 본문.
 *
 * 근거는 두 가지뿐이다. 여기 없는 분해 단계는 지어내지 말 것.
 *   - 회사 영상 ejkORyBQZZs (사진은 모두 이 영상의 장면)
 *   - MAGOIL S40 딜러 자료 Rev. 01 (2026-08-30) 5장 "시공 절차"
 * 다이와 관련 문장은 다이와 공식 유지관리 FAQ(DAIWA_FAQ_URL)에 있는 내용이다.
 */
export const GUIDE_VIDEO_ID = 'ejkORyBQZZs'
export const GUIDE_VIDEO_URL = `https://www.youtube.com/watch?v=${GUIDE_VIDEO_ID}`
export const DAIWA_FAQ_URL = 'https://daiwa.us/pages/general-reel-maintenance-faq-s'

export const QUICK_FACTS = [
  { label: 'Amount', value: '1–2 drops per magnetic seal' },
  { label: 'How often', value: 'At least once a season in saltwater' },
  { label: 'Time', value: 'About 10 minutes per seal, once practiced' },
  { label: 'One 1 ml bottle', value: 'About 20–25 drops' },
] as const

export const TOOLS = [
  'Mag seal oil (ferrofluid)',
  'Lint-free swabs',
  'Screwdrivers and a wrench that fit your reel',
  'Tweezers for small clips and washers',
  'Gloves and a clean, non-magnetic work surface',
  'The parts diagram for your exact reel model',
] as const

export const SEAL_LOCATIONS = [
  { place: 'Main shaft seal', where: 'Under the rotor, around the center of the shaft', time: '0:51', seconds: 51 },
  { place: 'Magsealed bearing', where: 'On the side of the reel body, around the threaded handle mount', time: '2:52', seconds: 172 },
  { place: 'Line roller', where: 'At the end of the bail arm, inside the line roller', time: '3:21', seconds: 201 },
] as const

type Step = { title: string; text: string[]; image?: string; alt?: string }

export const STEPS: readonly Step[] = [
  {
    title: 'Take the reel apart to reach the seal',
    text: [
      'Remove the spool and handle, then the small parts on the main shaft, then the rotor. The main shaft seal is the round plate you see underneath.',
      'Fasteners and part order differ between models, so follow the diagram for your reel. Lay the parts out in the order they came off, and keep steel filings away from the magnet.',
    ],
    image: shaftSeal,
    alt: 'Daiwa Magsealed reel with the rotor removed, showing the round magnetic seal plate around the main shaft',
  },
  {
    title: 'Wipe out all of the old oil',
    text: [
      'Clean the old fluid and dirt off the magnet and the collar with lint-free swabs until they come away clean. Do not add new oil on top of old oil, because the old fluid carries salt and oxidized residue with it.',
    ],
    image: wipeSeal,
    alt: 'Cotton swab wiping dark residue from the seal plate around the main shaft',
  },
  {
    title: 'Check the magnet and collar',
    text: [
      'Look for rust, corrosion, or damage. New oil cannot repair a damaged seal gap. If the parts are damaged, they need to be replaced first.',
    ],
  },
  {
    title: 'Add 1–2 drops at the main shaft seal',
    text: [
      'Place the oil at the gap around the collar, one drop at a time. The magnet pulls it into place, so there is no need to smear it around.',
      'Put the handle back on and turn it slowly so the oil closes into a ring, then wipe off anything left on the outside. In the video we add the oil in two small touches and turn the handle after each one.',
    ],
    image: applyShaftSeal,
    alt: 'Small bead of black mag seal oil being placed at the gap around the main shaft collar',
  },
  {
    title: 'Do the Magsealed bearing, if your reel has one',
    text: [
      'This bearing sits around the threaded handle mount on the side of the body. Take off the cap or handle if it covers the bearing.',
      'Add a drop, turn the handle, and repeat once.',
    ],
    image: applyBearing,
    alt: 'Mag seal oil being added to the Magsealed bearing on the side of the reel body',
  },
  {
    title: 'Do the line roller, if yours is Magsealed',
    text: [
      'Remove the line roller screw and roller parts, then place a drop on the magnetic plate. Add one more so you can see oil on the plate, and put the roller back together.',
    ],
    image: applyLineRoller,
    alt: 'Mag seal oil being placed on the magnetic plate of a disassembled line roller',
  },
  {
    title: 'Reassemble and test',
    text: [
      'Refit the rotor and the remaining parts in reverse order. Turn the handle slowly for several turns to settle the oil, then check that the reel turns smoothly without catching.',
    ],
  },
]

export const AMOUNT_IMAGE = {
  src: amount,
  alt: 'A sesame-seed-sized bead of mag seal oil on the tip of a fine applicator',
  caption: 'One touch in the video is about the size of a sesame seed.',
} as const

export const MISTAKES = [
  { title: 'Using regular reel oil or grease', text: 'Magnets do not hold it, so it cannot form the seal.' },
  { title: 'Adding too much', text: 'Extra oil does not seal better. It is thrown off when you reel fast.' },
  { title: 'Mixing or thinning', text: 'Do not mix with another brand of ferrofluid or dilute it with solvent.' },
  { title: 'Leaving it on silicone rubber', text: 'Avoid long contact between Magoil S40 and silicone rubber parts.' },
] as const

export const FAQS = [
  {
    q: 'How do I know if my Daiwa reel is Magsealed?',
    a: 'Look for the MAGSEALED mark on the reel or in its specifications. Versions of the same model name can differ, so check your exact reel. Not every Magsealed reel has all three seal locations shown here.',
  },
  {
    q: 'Can I use regular reel oil instead of mag seal oil?',
    a: 'No. The seal is a ring of magnetic fluid held in place by a magnet. Regular oil and grease are not magnetic, so they do not stay in the gap.',
  },
  {
    q: 'How often should mag seal oil be replaced?',
    a: 'For saltwater use, we recommend servicing the seal at least once a season.',
  },
  {
    q: 'Does fresh oil make the reel waterproof?',
    a: 'No. The seal reduces the water and dust that get in. It does not make a reel safe to submerge.',
  },
  {
    q: 'Is this Daiwa oil?',
    a: 'No. Magoil S40 is an independent, silicone-based ferrofluid made in Korea by MAGRON.',
  },
] as const
