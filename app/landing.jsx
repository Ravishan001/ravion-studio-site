// Shared pieces for the search landing pages (price page, WhatsApp chatbot page).
// Prices and plan contents come from site-config.js, like the service pages.
import { CONTACT } from './site-config';
import { SITE, rs, usd, waLink } from './services/data';
import { Icon } from './services/chrome';

export const meta = ({ title, description, path }) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: 'website', images: ['/og.png'], siteName: 'Ravion Studio' },
  twitter: { card: 'summary_large_image', title, description },
});

export const provider = {
  '@type': 'ProfessionalService',
  name: 'Ravion Studio',
  url: SITE,
  telephone: '+' + CONTACT.call,
  email: CONTACT.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Kuliyapitiya', addressCountry: 'LK' },
};

export const pageSchema = ({ name, description, path, tiers, faqs, crumb }) => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: `${SITE}${path}`,
    areaServed: [{ '@type': 'Country', name: 'Sri Lanka' }],
    availableLanguage: ['en', 'si'],
    provider,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'LKR',
      lowPrice: Math.min(...tiers.map((t) => t.lkr)),
      highPrice: Math.max(...tiers.map((t) => t.lkr)),
      offerCount: tiers.length,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: crumb, item: `${SITE}${path}` },
    ],
  },
];

export function Buttons({ wa, light = true }) {
  return (
    <div className="svc-ctas">
      <a className="btn btn-sun" href={waLink(wa)} target="_blank" rel="noopener" data-cta>
        <Icon name="wa" size={18} /> WhatsApp {CONTACT.whatsappDisplay}
      </a>
      <a className={`btn ${light ? 'btn-line-light' : 'btn-line'}`} href={`tel:+${CONTACT.call}`} data-cta>
        Call {CONTACT.callDisplay}
      </a>
    </div>
  );
}

/** One table with every plan side by side: the thing people searching for a price want to see first. */
export function PriceTable({ tiers, caption, careText }) {
  return (
    <div style={{ overflowX: 'auto', marginTop: 20 }}>
      <table className="svc-table" aria-label={caption} style={{ minWidth: 640 }}>
        <thead>
          <tr>
            <th scope="col">Package</th>
            <th scope="col">Price in Sri Lanka</th>
            <th scope="col">Clients abroad</th>
            <th scope="col">What is included</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t) => (
            <tr key={t.name.en}>
              <td>
                <b>{t.name.en}</b>
              </td>
              <td>
                <b>from {rs(t.lkr)}</b>
              </td>
              <td>from {usd(t.usd)}</td>
              <td style={{ color: 'inherit', fontWeight: 400 }}>{t.items.map((i) => i.en).join(' · ')}</td>
            </tr>
          ))}
          {careText && (
            <tr>
              <td>
                <b>Monthly care (optional)</b>
              </td>
              <td colSpan={3} style={{ color: 'inherit', fontWeight: 400 }}>
                {careText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function Plans({ tiers, label }) {
  return (
    <div className="plans svc-plans">
      {tiers.map((t) => (
        <article key={t.name.en} className={`plan ${t.featured ? 'featured' : ''}`}>
          <div className="plan-top">
            <h3>{t.name.en}</h3>
            {t.featured && <p className="plan-flag">Most chosen</p>}
          </div>
          <p className="price">
            <span className="price-from">from</span> {rs(t.lkr)}
          </p>
          <p className="svc-plan-usd">{usd(t.usd)} for clients abroad</p>
          <ul>
            {t.items.map((it) => (
              <li key={it.en}>
                <Icon name="check" size={16} /> {it.en}
              </li>
            ))}
          </ul>
          <a className={`btn ${t.featured ? 'btn-sun' : 'btn-line'}`} href={waLink(`${label} – ${t.name.en}: `)} target="_blank" rel="noopener" data-cta>
            Ask about this plan
          </a>
        </article>
      ))}
    </div>
  );
}

export function Faq({ faqs, wa }) {
  return (
    <section className="svc-section">
      <div className="wrap faq-wrap">
        <div>
          <h2>Questions</h2>
          <p className="muted">
            Something else? Ask us on{' '}
            <a href={waLink(wa)} target="_blank" rel="noopener">
              WhatsApp
            </a>
            .
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
