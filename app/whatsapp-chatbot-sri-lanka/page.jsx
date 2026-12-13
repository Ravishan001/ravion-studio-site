// "WhatsApp chatbot Sri Lanka": the AI WhatsApp assistant service, with prices and a live demo.
import { CONTACT } from '../site-config';
import { sol, rs, usd, waLink } from '../services/data';
import { SvcHeader, SvcFooter, Icon } from '../services/chrome';
import { meta, pageSchema, Buttons, PriceTable, Plans, Faq } from '../landing';

const PATH = '/whatsapp-chatbot-sri-lanka';
const s = sol('ai');
const [site, whatsapp] = s.tiers;
const WA = 'Hi, I would like to know about a WhatsApp chatbot: ';

const TITLE = `WhatsApp Chatbot Sri Lanka: AI Assistant From ${rs(whatsapp.lkr)}`;
const DESCRIPTION = `WhatsApp chatbot in Sri Lanka that answers customers in Sinhala and English on your own number. From ${rs(whatsapp.lkr)}. Try the live demo.`;

export const metadata = meta({ title: TITLE, description: DESCRIPTION, path: PATH });

const FEATURES = [
  ['Answers on your own WhatsApp number', 'Customers message the number they already know. The assistant replies in seconds, day and night.'],
  ['Sinhala, Singlish and English', 'It replies in the language the customer writes in.'],
  ['Prices, services and bookings', 'It answers from the information you approve: your services, prices, opening hours and location.'],
  ['Hands the chat to you', 'When a customer wants a call, a quote or a discount, it alerts you and pauses while you reply.'],
  ['Owner alerts', 'You get a message when a serious enquiry comes in, so no lead is left waiting.'],
  ['Monthly report', 'See how many chats it handled and what customers asked most.'],
];

const FAQS = [
  {
    q: 'How much does a WhatsApp chatbot cost in Sri Lanka?',
    a: `At Ravion Studio a WhatsApp assistant starts from ${rs(whatsapp.lkr)}. A chat assistant for your website only starts from ${rs(site.lkr)}. Monthly care starts from ${rs(s.care.lkr)}. AI usage costs depend on how many messages your assistant handles.`,
  },
  {
    q: 'Can the chatbot reply in Sinhala?',
    a: 'Yes. It replies in Sinhala, Singlish or English, following the language the customer uses.',
  },
  {
    q: 'Do I need a separate WhatsApp number?',
    a: 'Usually, yes. The assistant runs on the official WhatsApp Business Platform, and a number used there can’t also be logged into the WhatsApp Business app. We set the number up for you.',
  },
  {
    q: 'Will the AI say wrong things to my customers?',
    a: 'It only answers from information you approve, such as prices, hours and services. When it is not sure, it passes the chat to you.',
  },
  {
    q: 'Can I take over a chat myself?',
    a: 'Yes. The assistant alerts you when a customer wants a call, a quote or a discount, and pauses while you reply.',
  },
  {
    q: 'How long does it take to set up?',
    a: 'An AI assistant usually takes 1–3 weeks, including the time to collect your business information and test the answers.',
  },
  {
    q: 'Can I try one before I buy?',
    a: `Yes. Message ${CONTACT.whatsappDisplay} on WhatsApp and talk to the assistant we built for Ravion Studio.`,
  },
];

const STEPS = [
  ['Free call', 'We learn what your customers ask and how you answer today.'],
  ['Your information', 'You give us your services, prices, hours and rules. We turn them into the assistant’s knowledge.'],
  ['Number set-up and testing', 'We set up the WhatsApp number and you test the answers yourself.'],
  ['Go live and tune', 'The assistant starts answering. We read real chats and improve the weak answers.'],
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema({ name: 'WhatsApp chatbot (AI assistant)', description: DESCRIPTION, path: PATH, tiers: [site, whatsapp], faqs: FAQS, crumb: 'WhatsApp chatbot Sri Lanka' })) }}
      />
      <SvcHeader />
      <main className="svc">
        <section className="svc-hero">
          <div className="wrap">
            <nav className="svc-crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">WhatsApp chatbot</span>
            </nav>
            <div className="svc-hero-grid">
              <div>
                <p className="svc-kicker">
                  <Icon name="spark" size={18} /> AI WhatsApp assistant
                </p>
                <h1>WhatsApp chatbot for businesses in Sri Lanka</h1>
                <p className="svc-intro">
                  An AI assistant that answers your customers on your own WhatsApp number, in Sinhala and English. It gives your prices, takes bookings and hands the chat to
                  you when a person is needed. From <b>{rs(whatsapp.lkr)}</b>.
                </p>
                <div className="svc-ctas">
                  <a className="btn btn-sun" href={waLink('Hi')} target="_blank" rel="noopener" data-cta>
                    <Icon name="wa" size={18} /> Try the live demo on WhatsApp
                  </a>
                  <a className="btn btn-line-light" href={`tel:+${CONTACT.call}`} data-cta>
                    Call {CONTACT.callDisplay}
                  </a>
                </div>
              </div>
              <aside className="svc-pricecard" aria-label="Starting price">
                <p className="svc-pricecard-label">WhatsApp assistant from</p>
                <p className="svc-pricecard-price">{rs(whatsapp.lkr)}</p>
                <p className="svc-pricecard-usd">about {usd(whatsapp.usd)} for clients abroad</p>
                <ul>
                  {whatsapp.items.map((i) => (
                    <li key={i.en}>
                      <Icon name="check" size={16} /> {i.en}
                    </li>
                  ))}
                </ul>
                <p className="svc-pricecard-note">50% to start, 50% at launch. Exact price after a free call.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="svc-section" id="demo">
          <div className="wrap svc-guide">
            <div>
              <h2>Try a WhatsApp chatbot now</h2>
              <p className="muted">
                The quickest way to judge one is to talk to it. Message {CONTACT.whatsappDisplay} on WhatsApp. The assistant that replies, shares our prices and alerts us when
                you want a call is one we built. Ask it anything in Sinhala or English.
              </p>
              <div className="svc-ctas">
                <a className="btn btn-sun" href={waLink('Hi')} target="_blank" rel="noopener" data-cta>
                  <Icon name="wa" size={18} /> Open WhatsApp
                </a>
              </div>
            </div>
            <table className="svc-table">
              <thead>
                <tr>
                  <th scope="col">Try asking</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>“Website ekak hadanna kiyada?”</td>
                </tr>
                <tr>
                  <td>“What does a WhatsApp assistant include?”</td>
                </tr>
                <tr>
                  <td>“Can I talk to someone?”</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="svc-section">
          <div className="wrap">
            <h2>What the WhatsApp assistant does</h2>
            <div className="svc-features">
              {FEATURES.map(([name, text]) => (
                <article key={name} className="svc-feature">
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="svc-section svc-pricing" id="price-list">
          <div className="wrap">
            <h2>WhatsApp chatbot price in Sri Lanka</h2>
            <p className="muted">Starting prices in Sri Lankan rupees. Clients abroad pay the USD price shown.</p>
            <PriceTable
              tiers={s.tiers}
              caption="AI assistant packages and prices"
              careText={`from ${rs(s.care.lkr)} a month: hosting, backups, security updates, fixes and small changes. AI usage depends on the number of messages.`}
            />
            <p className="pay-note">
              A bot that replies to customers on WhatsApp is the {whatsapp.name.en}. The {site.name.en} chats on your website only and hands the customer over to your WhatsApp.
            </p>
          </div>
        </section>

        <section className="svc-section">
          <div className="wrap">
            <h2>What each package includes</h2>
            <Plans tiers={s.tiers} label="AI assistant" />
          </div>
        </section>

        <section className="svc-section svc-process">
          <div className="wrap">
            <h2>How it works</h2>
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
              ඔයාගේම WhatsApp number එකෙන් customers ලාට සිංහලෙන් සහ English වලින් උත්තර දෙන AI assistant එකක්. මිල ගණන් කියනවා, bookings ගන්නවා, කෙනෙක් ඕන වෙලාවට chat එක
              ඔයාට දෙනවා. {rs(whatsapp.lkr)} ඉඳන්. මුලින් {CONTACT.whatsappDisplay} ට WhatsApp message එකක් දාලා අපේ assistant එක try කරලා බලන්න.
            </p>
          </div>
        </section>

        <section className="svc-cta">
          <div className="wrap">
            <h2>Want one for your business?</h2>
            <p>Tell us what your customers ask most. You get a clear price and a timeline.</p>
            <Buttons wa={WA} />
            <div className="svc-others">
              <p>More</p>
              <ul>
                <li>
                  <a href="/services/ai-chatbots">
                    AI chatbots and agents <Icon name="arrow" size={15} />
                  </a>
                </li>
                <li>
                  <a href="/website-design-price-sri-lanka">
                    Website design price <Icon name="arrow" size={15} />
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
