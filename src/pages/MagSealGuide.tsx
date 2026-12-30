import { Link } from 'react-router-dom'
import { AMAZON_US_URL } from '@/pages/products/magoil/content'
import { Section, YouTubeEmbed } from '@/pages/products/magoil/components'
import {
  AMOUNT_IMAGE,
  DAIWA_FAQ_URL,
  FAQS,
  GUIDE_VIDEO_ID,
  GUIDE_VIDEO_URL,
  MISTAKES,
  QUICK_FACTS,
  SEAL_LOCATIONS,
  STEPS,
  TOOLS,
} from '@/pages/magSealGuideData'
import '@/assets/design/products/magoil.css'
import '@/assets/design/mag-seal-guide.css'

function AmazonButton() {
  return (
    <a
      className="mg-btn mg-btn--primary mg-btn--amazon"
      href={AMAZON_US_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      Buy on Amazon (USA)
    </a>
  )
}

/** 영어로만 있는 화면. 한국어·중국어 주소는 App.tsx 에서 맥오일 화면으로 보낸다. */
export default function MagSealGuide() {
  return (
    <article className="mg-page msg-page">
      <header className="mg-hero">
        <div className="msg-hero__inner">
          <h1 className="mg-hero__title">How to Replace Daiwa Mag Seal Oil</h1>
          <p className="mg-hero__lead">
            Wipe out the old oil, place 1–2 drops of fresh mag seal oil on each magnetic seal, and
            turn the handle slowly until it settles. This guide shows the three places to check on a
            Daiwa Magsealed spinning reel, with photos and a video.
          </p>
          <dl className="msg-facts">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mg-cta-group">
            <AmazonButton />
          </div>
          <p className="msg-hero__note">
            Magoil S40 is made by MAGRON. We are not affiliated with or endorsed by Daiwa.
          </p>
        </div>
      </header>

      <div className="mg-page__body">
        <aside className="mg-warning msg-warning">
          <strong>Before you start:</strong> Daiwa’s{' '}
          <a href={DAIWA_FAQ_URL} target="_blank" rel="noopener noreferrer">
            reel maintenance FAQ
          </a>{' '}
          says Magsealed parts should be serviced by a Daiwa service center. If your reel is under
          warranty, or you are not comfortable taking it apart, use a service center instead.
        </aside>

        <Section title="Watch the replacement video">
          <YouTubeEmbed
            videoId={GUIDE_VIDEO_ID}
            title="How to replace mag seal oil in a Daiwa Magsealed reel"
            watchUrl={GUIDE_VIDEO_URL}
            note="4 min 44 sec, with English captions. The bottle in the video is our earlier packaging. Magoil S40 now comes in a dropper bottle."
          />
        </Section>

        <Section title="Where the mag seals are">
          <div className="mg-prose">
            <p>
              The reel in our video has three. Yours may have fewer, so check your parts diagram.
            </p>
          </div>
          <table className="msg-table">
            <thead>
              <tr>
                <th scope="col">Seal</th>
                <th scope="col">Where to find it</th>
                <th scope="col">In the video</th>
              </tr>
            </thead>
            <tbody>
              {SEAL_LOCATIONS.map((row) => (
                <tr key={row.place}>
                  <th scope="row">{row.place}</th>
                  <td>{row.where}</td>
                  <td>
                    <a
                      href={`${GUIDE_VIDEO_URL}&t=${row.seconds}s`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {row.time}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section title="What you need">
          <ul className="mg-check-list msg-tools">
            {TOOLS.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Section>

        <Section title="Replace the oil step by step">
          <ol className="msg-steps">
            {STEPS.map((step, i) => (
              <li key={step.title} className={`msg-step${step.image ? '' : ' msg-step--text'}`}>
                <div className="msg-step__body">
                  <h3>
                    <span className="msg-step__num">{i + 1}</span>
                    {step.title}
                  </h3>
                  {step.text.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
                {step.image ? (
                  <img src={step.image} alt={step.alt} width={960} height={720} loading="lazy" />
                ) : null}
              </li>
            ))}
          </ol>
        </Section>

        <Section title="How much mag seal oil to use">
          <div className="msg-amount">
            <div className="mg-prose">
              <p>
                Use 1–2 drops per seal. A 1 ml bottle of Magoil S40 holds about 20–25 drops, so one
                bottle covers several services.
              </p>
              <p>
                Store the bottle upright at room temperature, away from direct sunlight and strong
                magnets. Unopened, it keeps for 60 months.
              </p>
            </div>
            <figure className="mg-figure">
              <img src={AMOUNT_IMAGE.src} alt={AMOUNT_IMAGE.alt} width={960} height={720} loading="lazy" />
              <figcaption>{AMOUNT_IMAGE.caption}</figcaption>
            </figure>
          </div>
        </Section>

        <Section title="Mistakes to avoid">
          <dl className="msg-pairs">
            {MISTAKES.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Common questions">
          <dl className="msg-pairs msg-pairs--faq">
            {FAQS.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <section className="mg-cta-banner">
          <div className="mg-cta-banner__inner">
            <h2>Get Magoil S40 for your reel</h2>
            <p className="mg-cta-banner__lead">
              Silicone-based mag seal oil in a 1 ml dropper bottle. Made in Korea by MAGRON.
            </p>
            <div className="mg-cta-group">
              <AmazonButton />
            </div>
            <p className="mg-cta-banner__note">
              Not sure it fits your reel? Read{' '}
              <Link to="/en/magoil">how Mag-oil works</Link> or email{' '}
              <a href="mailto:magron@magron.co.kr">magron@magron.co.kr</a> with your reel model.
            </p>
          </div>
        </section>

        <p className="msg-legal">
          Daiwa and Magsealed are trademarks of their owner and are used here only to describe
          compatibility. Magoil S40 is an independent product, not made, endorsed, or sponsored by
          Daiwa.
        </p>
      </div>
    </article>
  )
}
