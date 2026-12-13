// "Website design price in Sri Lanka": the page for the searches Search Console shows most
// (web design sri lanka price, website design price in sri lanka, web design price list sri lanka).
import { ESTIMATOR } from '../site-config';
import { sol, rs, usd } from '../services/data';
import { SvcHeader, SvcFooter, Icon } from '../services/chrome';
import { meta, pageSchema, Buttons, PriceTable, Plans, Faq } from '../landing';

const PATH = '/website-design-price-sri-lanka';
const s = sol('website');
const [starter, business, store] = s.tiers;
const addons = ESTIMATOR.types.website.modules;
const WA = 'Hi, I would like a price for a website: ';

const TITLE = `Website Design Price in Sri Lanka (2026): From ${rs(starter.lkr)}`;
const DESCRIPTION = `Website design price in Sri Lanka for 2026: Starter from ${rs(starter.lkr)}, Business from ${rs(business.lkr)}, store from ${rs(store.lkr)}. Full price list.`;

export const metadata = meta({ title: TITLE, description: DESCRIPTION, path: PATH });

const FAQS = [
  {
    q: 'How much does a website cost in Sri Lanka?',
    a: `At Ravion Studio a Starter website starts from ${rs(starter.lkr)}, a Business website from ${rs(business.lkr)} and an Online store from ${rs(store.lkr)}. The exact price depends on the pages and features you need, and we confirm it after a free call.`,
  },
  {
    q: 'Why do you say "from"? What changes the price?',
    a: 'The number of pages, a second language, a booking or order form, an online store with card payments, and extras such as a blog or a logo. The price list on this page shows what each extra adds.',
  },
  {
    q: 'Is there a monthly fee for a website?',
    a: `Only if you choose it. The optional care plan for a website starts from ${rs(s.care.lkr)} a month and covers hosting, backups, security updates, fixes and small changes. You own the code, your data and your domain either way.`,
  },
  {
    q: 'How do I pay?',
    a: '50% before work starts and 50% when the website goes live.',
  },
  {
    q: 'How long does a website take?',
    a: 'A business website usually goes live in about 1–2 weeks once we have your text and photos. Online stores take longer, depending on the number of products.',
  },
  {
    q: 'Is the domain name included?',
    a: 'The domain is registered in your name, so it stays yours. Its yearly fee depends on the name you choose (.lk and .com cost different amounts), and we tell you the cost before you pay.',
  },
  {
    q: 'Can the website be in Sinhala and English?',
    a: `Yes. Sinhala and English comes with the Business website. The Starter website is in one language.`,
  },
  {
    q: 'Do you guarantee the first page of Google?',
    a: 'No, and nobody honestly can. Every website includes basic SEO, Google Maps and your Google Business Profile set-up, so Google can find and understand your business.',
  },
];

const STEPS = [
  ['Free call', 'Tell us about your business. You get advice on the right package and a clear price.'],
  ['50% to start', 'You send your text, photos and logo. Rough notes are fine.'],
  ['Design and build', 'You see the website on your own phone and ask for changes.'],
  ['Launch', 'The site goes live, the other 50% is paid, and your Google listing is connected.'],
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema({ name: 'Website design', description: DESCRIPTION, path: PATH, tiers: s.tiers, faqs: FAQS, crumb: 'Website design price in Sri Lanka' })) }}
      />
      <SvcHeader />
      <main className="svc">
        <section className="svc-hero">
          <div className="wrap">
            <nav className="svc-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Website design price</span>
            </nav>
            <div className="svc-hero-grid">
              <div>
                <p className="svc-kicker">
                  <Icon name="globe" size={18} /> Price list · 2026
                </p>
                <h1>Website design price in Sri Lanka (2026)</h1>
                <p className="svc-intro">
                  A business website in Sri Lanka starts from <b>{rs(starter.lkr)}</b> with Ravion Studio. A larger website with a booking form and Sinhala and English starts
                  from <b>{rs(business.lkr)}</b>, and an online store with card payments from <b>{rs(store.lkr)}</b>. The full price list is below, with what each package
                  includes and what it costs each month.
                </p>
                <Buttons wa={WA} />
              </div>
              <aside className="svc-pricecard" aria-label="Starting prices">
                <p className="svc-pricecard-label">Websites from</p>
                <p className="svc-pricecard-price">{rs(starter.lkr)}</p>
                <p className="svc-pricecard-usd">about {usd(starter.usd)} for clients abroad</p>
                <ul>
                  <li>
                    <Icon name="check" size={16} /> Live in about 1–2 weeks
                  </li>
                  <li>
                    <Icon name="check" size={16} /> 50% to start, 50% at launch
                  </li>
                  <li>
                    <Icon name="check" size={16} /> You own the code and domain
                  </li>
                  <li>
                    <Icon name="check" size={16} /> Monthly care is optional
                  </li>
                </ul>
                <p className="svc-pricecard-note">Exact price after a free call.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="svc-section svc-pricing" id="price-list">
          <div className="wrap">
            <h2>Web design price list for Sri Lanka</h2>
            <p className="muted">Starting prices in Sri Lankan rupees. Clients abroad pay the USD price shown.</p>
            <PriceTable
              tiers={s.tiers}
              caption="Website packages and prices"
              careText={`from ${rs(s.care.lkr)} a month: hosting, backups, security updates, fixes and small changes`}
            />
          </div>
        </section>

        <section className="svc-section">
          <div className="wrap">
            <h2>What each website package includes</h2>
            <Plans tiers={s.tiers} label="Website" />
          </div>
        </section>

        <section className="svc-section">
          <div className="wrap svc-guide">
            <div>
              <h2>What changes the price of a website?</h2>
              <p className="muted">
                A website with five pages costs less than one with a store and two languages. These are the usual extras and what each adds to a Starter website. Use the{' '}
                <a href="/#estimate">price estimator</a> to add them up for your own site.
              </p>
            </div>
            <table className="svc-table">
              <thead>
                <tr>
                  <th scope="col">Extra</th>
                  <th scope="col">Adds about</th>
                </tr>
              </thead>
              <tbody>
                {addons.map((m) => (
                  <tr key={m.id}>
                    <td>{m.label.en}</td>
                    <td>
                      <b>{rs(m.lkr)}</b>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="svc-section">
          <div className="wrap svc-guide">
            <div>
              <h2>Which package fits your business?</h2>
              <p className="muted">Pick by what you want visitors to do: call you, book or order, or buy online.</p>
            </div>
            <table className="svc-table">
              <thead>
                <tr>
                  <th scope="col">If you need</th>
                  <th scope="col">Choose</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>To be found on Google and get calls and WhatsApp messages (shop, salon, workshop, tuition class)</td>
                  <td>
                    <b>
                      {starter.name.en}, from {rs(starter.lkr)}
                    </b>
                  </td>
                </tr>
                <tr>
                  <td>Bookings or orders from the site, Sinhala and English, and to change text and photos yourself (clinic, restaurant, gym, agency)</td>
                  <td>
                    <b>
                      {business.name.en}, from {rs(business.lkr)}
                    </b>
                  </td>
                </tr>
                <tr>
                  <td>To sell products online with a cart, card payments and delivery options</td>
                  <td>
                    <b>
                      {store.name.en}, from {rs(store.lkr)}
                    </b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="svc-section svc-process">
          <div className="wrap">
            <h2>How long it takes and how you pay</h2>
            <ol className="svc-steps">
              {STEPS.map(([name, text], i) => (
                <li key={name}>
                  <span className="svc-step-n">{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Faq faqs={FAQS} wa={WA} />

        <section className="svc-section svc-si" lang="si">
          <div className="wrap">
            <h2>සිංහලෙන්</h2>
            <p>
              ලංකාවේ business එකකට website එකක් {rs(starter.lkr)} ඉඳන් හදාගන්න පුළුවන්. Booking form එකක්, සිංහල සහ English දෙකම ඕන නම් {rs(business.lkr)} ඉඳන්. Online store
              එකක් {rs(store.lkr)} ඉඳන්. වැඩ පටන් ගන්න 50%ක්, site එක live වුණාම ඉතුරු 50%. Code එකයි domain එකයි ඔයාගේමයි. නිවැරදි මිල free call එකකින් පස්සේ කියනවා.
            </p>
          </div>
        </section>

        <section className="svc-cta">
          <div className="wrap">
            <h2>Get your website price today</h2>
            <p>Tell us what your business does. You get a clear price and a timeline, with no pressure.</p>
            <Buttons wa={WA} />
            <div className="svc-others">
              <p>More</p>
              <ul>
                <li>
                  <a href="/services/website-design">
                    Website design service <Icon name="arrow" size={15} />
                  </a>
                </li>
                <li>
                  <a href="/whatsapp-chatbot-sri-lanka">
                    WhatsApp chatbot <Icon name="arrow" size={15} />
                  </a>
                </li>
                <li>
                  <a href="/blog">
                    Blog <Icon name="arrow" size={15} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SvcFooter />
    </>
  );
}
