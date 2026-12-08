import { CONTACT, POS_SUBSCRIPTION as P, SOLUTIONS } from '../site-config';
import { SITE, waLink } from '../services/data';
import { SvcHeader, SvcFooter, Icon } from '../services/chrome';
import SubscribeForm from './form';

const rs = (n) => `Rs. ${Math.round(n).toLocaleString('en-US')}`;
const customFrom = SOLUTIONS.find((s) => s.id === 'pos').tiers[0].lkr;

const TITLE = `Ravion POS – POS System for ${rs(P.monthly)} a Month | Ravion Studio`;
const DESC = `Ravion POS is a POS platform for Sri Lankan shops: billing, stock and reports, customised for your shop, with a mobile app. ${rs(
  P.setup
)} setup, then ${rs(P.monthly)} a month by card.`;

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/ravion-pos' },
  openGraph: { title: TITLE, description: DESC, url: '/ravion-pos', type: 'website', images: ['/og.png'], siteName: 'Ravion Studio' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
};

const STEPS = [
  ['Subscribe with your card', `Pay ${rs(P.setup)} setup plus the first month (${rs(P.monthly)}) on PayHere's secure page.`],
  ['We set it up for your shop', 'We call you within one working day, add your items, prices, receipt details and staff, and shape it to how your shop works.'],
  ['Start billing', 'Use the mobile app on your phone, or add a PC or tablet at the counter. We train you and your staff.'],
  ['We look after it', `Hosting, backups, updates and support continue every month for ${rs(P.monthly)}, charged to the same card.`],
];

const FAQ = [
  [
    'What is the difference between Ravion POS and a custom POS?',
    `Ravion POS is our ready POS platform, customised for your shop and paid monthly. A custom POS is built only for you from ${rs(
      customFrom
    )}, for shops that need special features, many counters or branches.`,
  ],
  [
    'Can I use it with only a phone?',
    'Yes. The mobile app for Android and iPhone does billing, stock and sales reports, so you can start without a computer. You can add a PC or tablet later.',
  ],
  [
    'How do the monthly payments work?',
    `You enter your card once on PayHere. The first charge is ${rs(P.setup + P.monthly)} (setup plus the first month). After that, ${rs(
      P.monthly
    )} is charged on the same date each month. PayHere sends a receipt for every payment.`,
  ],
  [
    'Is hardware included?',
    'No. Receipt printers, barcode scanners, cash drawers, phones and computers are not included. Tell us what you have, and we will tell you what works or what to buy.',
  ],
  [
    'What happens to my data?',
    'Your sales, stock and customer data belong to you. Ask us any time and we will export it for you.',
  ],
  [
    'How do I cancel?',
    `The minimum term is ${P.minMonths} months. After that, message us on WhatsApp or email ${CONTACT.email} and we stop the subscription before the next charge.`,
  ],
];

function schema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: P.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android, iOS, Web',
      url: `${SITE}/ravion-pos`,
      description: DESC,
      offers: {
        '@type': 'Offer',
        price: P.monthly,
        priceCurrency: 'LKR',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: P.monthly, priceCurrency: 'LKR', billingDuration: 'P1M' },
      },
      provider: { '@type': 'Organization', name: 'Ravion Studio', url: SITE },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
}

export default async function RavionPos({ searchParams }) {
  const sp = (await searchParams) || {};
  const cancelled = sp.cancelled === '1';
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} />
      <SvcHeader />
      <main>
        <section className="svc-hero">
          <div className="wrap">
            <nav className="svc-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> <span>/</span> <a href="/services/pos-system">POS systems</a> <span>/</span>{' '}
              <span aria-current="page">Ravion POS</span>
            </nav>
            <div className="svc-hero-grid">
              <div>
                <p className="svc-kicker">
                  <Icon name="pos" size={18} /> Ravion POS platform
                </p>
                <h1>A POS system for your shop, for {rs(P.monthly)} a month</h1>
                <p className="svc-intro">
                  Billing, stock and sales reports on one platform, customised for your shop. Run it from the mobile app alone, or add a PC at
                  the counter. One setup fee, then a small monthly payment on your card.
                </p>
                <p className="svc-intro rpos-si" lang="si">
                  ඔයාගේ කඩේට ගැලපෙන්න හදපු POS platform එකක්. Phone එකෙන් විතරක් වුණත් bill කරන්න පුළුවන්. Setup {rs(P.setup)}, ඊට පස්සේ
                  මාසෙට {rs(P.monthly)}යි.
                </p>
                <div className="svc-ctas">
                  <a className="btn btn-sun" href="#subscribe">
                    Subscribe with card <Icon name="arrow" size={18} />
                  </a>
                  <a className="btn btn-line-light" href={waLink('Hi, I want to know about Ravion POS')} target="_blank" rel="noopener">
                    <Icon name="wa" size={18} /> Ask on WhatsApp
                  </a>
                </div>
              </div>
              <aside className="svc-pricecard rpos-pricecard">
                <p className="svc-pricecard-label">Ravion POS</p>
                <p className="svc-pricecard-price">
                  {rs(P.monthly)}
                  <span className="rpos-per"> / month</span>
                </p>
                <p className="svc-pricecard-usd">+ {rs(P.setup)} setup, one time. Charged in LKR.</p>
                <ul>
                  {P.includes.map((it) => (
                    <li key={it.en}>
                      <Icon name="check" size={16} /> {it.en}
                    </li>
                  ))}
                </ul>
                <p className="svc-pricecard-note">Minimum {P.minMonths} months. Hardware not included.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="svc-section rpos-app-section">
          <div className="wrap rpos-split">
            <div>
              <p className="rpos-eyebrow">Mobile app included</p>
              <h2>Your whole shop on your phone</h2>
              <p className="rpos-lead">
                Ravion POS comes with a mobile app made to work on its own. If you only have a phone, that is enough to bill customers, check
                stock and see today&apos;s sales. When your shop grows, add a PC or tablet at the counter and everything stays in sync.
              </p>
              <ul className="rpos-ticks">
                {P.app.map((it) => (
                  <li key={it.en}>
                    <Icon name="check" size={16} /> {it.en}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rpos-phone" aria-hidden="true">
              <div className="rpos-phone-screen">
                <p className="rpos-ph-top">Today</p>
                <p className="rpos-ph-big">Rs. 48,350</p>
                <p className="rpos-ph-sub">62 bills</p>
                <div className="rpos-ph-row"><span>Low stock</span><b>4 items</b></div>
                <div className="rpos-ph-row"><span>Cash</span><b>Rs. 31,200</b></div>
                <div className="rpos-ph-row"><span>Card</span><b>Rs. 17,150</b></div>
                <div className="rpos-ph-row"><span>Top item</span><b>Milk powder 400g</b></div>
                <div className="rpos-ph-btn">New bill</div>
              </div>
            </div>
          </div>
        </section>

        <section className="svc-section rpos-steps-section">
          <div className="wrap">
            <h2>How it works</h2>
            <ol className="rpos-steps">
              {STEPS.map(([h, p], i) => (
                <li key={h}>
                  <span className="rpos-step-n">{i + 1}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="svc-section rpos-compare-section">
          <div className="wrap">
            <h2>Ravion POS or a custom POS?</h2>
            <div className="rpos-compare">
              <article className="rpos-opt is-main">
                <h3>Ravion POS</h3>
                <p className="rpos-opt-price">
                  {rs(P.setup)} setup + {rs(P.monthly)} / month
                </p>
                <p>Our POS platform, customised for your shop. Best for single shops, groceries, pharmacies, boutiques and cafés that want to start quickly.</p>
                <a className="btn btn-sun" href="#subscribe">Subscribe</a>
              </article>
              <article className="rpos-opt">
                <h3>Custom POS</h3>
                <p className="rpos-opt-price">from {rs(customFrom)}, one time</p>
                <p>Built only for your business, for many counters, branches or special features. You own the code.</p>
                <a className="btn btn-line" href="/services/pos-system">See custom POS plans</a>
              </article>
            </div>
          </div>
        </section>

        <section className="svc-section rpos-subscribe-section" id="subscribe">
          <div className="wrap rpos-split rpos-split-top">
            <div>
              <h2>Subscribe to Ravion POS</h2>
              <p className="rpos-lead">
                Fill in your details and you will go to PayHere&apos;s secure page to enter your card. We never see or store your card number.
              </p>
              <div className="rpos-bill">
                <div><span>Setup (one time)</span><b>{rs(P.setup)}</b></div>
                <div><span>First month</span><b>{rs(P.monthly)}</b></div>
                <div className="rpos-bill-total"><span>Pay today</span><b>{rs(P.setup + P.monthly)}</b></div>
                <div><span>Then every month</span><b>{rs(P.monthly)}</b></div>
              </div>
              <ul className="rpos-terms">
                <li>Minimum term {P.minMonths} months. After that, cancel any time before the next charge.</li>
                <li>Hardware (printer, scanner, phone, computer) is not included.</li>
                <li>Charged in LKR on the same date each month. PayHere emails a receipt for every payment.</li>
                <li>Your data stays yours, and we export it for you on request.</li>
              </ul>
            </div>
            <SubscribeForm cancelled={cancelled} minMonths={P.minMonths} waHref={waLink('Hi, I want to subscribe to Ravion POS')} />
          </div>
        </section>

        <section className="svc-section rpos-faq-section">
          <div className="wrap">
            <h2>Questions</h2>
            <div className="rpos-faq">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SvcFooter />
    </>
  );
}
