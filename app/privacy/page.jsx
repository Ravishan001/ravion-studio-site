import { CONTACT, COMPANY } from '../site-config';
import { EntityLine, LEGAL_LINKS } from '../legal';

export const metadata = {
  title: 'Privacy Policy | Ravion Studio',
  description: 'How Ravion Studio handles information from our website, chat assistant and contact form.',
  alternates: { canonical: '/privacy' },
};

const UPDATED = '17 December 2026';

export default function Privacy() {
  return (
    <main className="legal">
      <div className="legal-wrap">
        <a className="legal-back" href="/">
          ← Ravion Studio
        </a>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: {UPDATED}</p>

        <p>
          Ravion Studio LLC, a Wyoming limited liability company (&quot;Ravion Studio&quot;, &quot;we&quot;, &quot;us&quot;), builds software, apps, websites and AI agents for businesses. This page explains what
          information we collect through ravionstudio.com, why we collect it, and the choices you have.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <b>Chat messages.</b> When you use the chat assistant on this site, your messages and the assistant&apos;s replies are saved with a
            short reference code (for example RV-AB12C), the page language and the time. We don&apos;t ask for your name or number in the chat.
            If you share them, they are saved as part of the conversation.
          </li>
          <li>
            <b>Contact form and estimator.</b> When you send the contact form or an estimate, we receive what you enter: your name, phone
            number, business name, the service you need and your message. Some of these open WhatsApp with your message filled in, and
            nothing is sent until you press send in WhatsApp.
          </li>
          <li>
            <b>Ravion POS early access.</b> When you ask for early access on /ravion-pos, the details you enter (name, business name, phone,
            email and city) open in WhatsApp as a message, and nothing is sent until you press send. When card subscriptions open, card
            details will be entered on our payment processor&apos;s secure page; we will never see or store your full card number.
          </li>
          <li>
            <b>WhatsApp and email.</b> If you message or email us, we receive your number or address and what you write.
          </li>
          <li>
            <b>Technical data.</b> Our hosting provider processes your IP address and basic request details to deliver the site, keep it
            secure and stop abuse (for example, limiting how many chat messages can be sent per minute).
          </li>
          <li>
            <b>Visit statistics.</b> We count visits with our own cookie-free analytics: the page you view, how long you stay, which
            links you click, the site that sent you, your country and device type. You get an anonymous ID that changes every day, so
            we can&apos;t recognise you across days, and we don&apos;t store your IP address with these statistics.
          </li>
          <li>
            <b>Your settings.</b> Your currency choice (LKR or USD) is stored in your own browser so the site remembers it. We don&apos;t
            use advertising or tracking cookies.
          </li>
        </ul>

        <h2>Why we use it</h2>
        <ul>
          <li>To answer your questions and give you quotes.</li>
          <li>To continue a chat with you on WhatsApp, using the reference code, without asking you to repeat yourself.</li>
          <li>To improve our services and the chat assistant&apos;s answers.</li>
          <li>To keep the site working and secure.</li>
        </ul>
        <p>We don&apos;t sell your information and we don&apos;t use it for advertising.</p>

        <h2>Services that process it for us</h2>
        <ul>
          <li>
            <b>Google Gemini</b> generates the chat assistant&apos;s replies. Your chat messages are sent to Google for this.
          </li>
          <li>
            <b>Google Workspace (Sheets, Apps Script, Gmail)</b> stores chat logs and sends us email alerts.
          </li>
          <li>
            <b>Cloudflare</b> hosts and protects this website and our blog, and runs our visit statistics.
          </li>
          <li>
            <b>WhatsApp (Meta)</b> carries messages you choose to send us on WhatsApp.
          </li>
        </ul>
        <p>These providers may store data outside Sri Lanka and the United States.</p>

        <h2>How long we keep it</h2>
        <p>
          We keep chat logs and enquiries for up to 12 months, unless they become part of a project with you, in which case we keep
          them for as long as we work together and as required for our records.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Send your request with your chat reference
          code if you have one, and we will respond within 14 days.
        </p>

        <h2>Contact</h2>
        <p>
          WhatsApp: <a href={`https://wa.me/${CONTACT.whatsapp}`}>{CONTACT.whatsappDisplay}</a>
          <br />
          Phone: <a href={`tel:+${CONTACT.call}`}>{CONTACT.callDisplay}</a>
          <br />
          Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <br />
          {COMPANY.legalName}, {COMPANY.addressLine}. Delivery team in {COMPANY.delivery}.
        </p>

        <h2>Changes</h2>
        <p>If we change this policy, we will update this page and the date at the top.</p>

        <h2>YouTube API Services</h2>
        <p>
          Our internal publishing tool, Story Studio, uses YouTube API Services to upload videos, thumbnails and subtitles to the
          owner&apos;s own YouTube channels and to read the owner&apos;s own channel statistics. By using it, the channel owner agrees to be
          bound by the <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>. Google&apos;s privacy policy applies to
          this data: <a href="http://www.google.com/policies/privacy">Google Privacy Policy</a>.
        </p>
        <p>
          We store only the authorization token needed to publish to the connected channel. We do not sell, share or use this data for
          advertising. You can revoke our access at any time at{' '}
          <a href="https://security.google.com/settings/security/permissions">Google security settings</a>, and you can ask us to
          delete stored data by emailing <a href="mailto:hello@ravionstudio.com">hello@ravionstudio.com</a>.
        </p>
        <div className="legal-foot">
          <EntityLine />
          <nav className="legal-links" aria-label="Legal">
            {LEGAL_LINKS.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </main>
  );
}
