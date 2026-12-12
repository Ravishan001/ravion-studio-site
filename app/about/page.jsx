import { CONTACT, COMPANY } from '../site-config';
import { LegalPage } from '../legal';

export const metadata = {
  title: 'About Ravion Studio | Ravion Studio LLC',
  description: `${COMPANY.legalName} is a US-registered software company with its delivery team in ${COMPANY.delivery}.`,
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <LegalPage title="About Ravion Studio">
      <p>
        Ravion Studio builds management systems, POS, mobile apps, websites and AI agents for small and growing businesses, in Sri Lanka
        and abroad.
      </p>

      <h2>The company</h2>
      <table className="legal-table">
        <tbody>
          <tr>
            <th>Legal name</th>
            <td>{COMPANY.legalName}</td>
          </tr>
          <tr>
            <th>Type</th>
            <td>Limited liability company, formed in {COMPANY.state}, USA</td>
          </tr>
          <tr>
            <th>Registered office</th>
            <td>{COMPANY.addressLine}</td>
          </tr>
          <tr>
            <th>Founded</th>
            <td>{COMPANY.founded}</td>
          </tr>
          <tr>
            <th>Founder</th>
            <td>
              <a href="/ravishan-tennakoon/">{COMPANY.founder}</a>
            </td>
          </tr>
          <tr>
            <th>Team</th>
            <td>
              {COMPANY.team} {COMPANY.team === 1 ? 'person' : 'people'}, working from {COMPANY.delivery}
            </td>
          </tr>
          <tr>
            <th>Contact</th>
            <td>
              {CONTACT.email} · WhatsApp {CONTACT.whatsappDisplay} · Call {CONTACT.callDisplay}
            </td>
          </tr>
        </tbody>
      </table>

      <h2>How we are set up</h2>
      <p>
        {COMPANY.legalName} is registered in the United States, and our delivery team designs and builds everything from {COMPANY.delivery}.
        We work online with every client, in English and Sinhala, so there is no walk-in office. Clients in Sri Lanka are billed in LKR and
        clients abroad in USD.
      </p>

      <h2>What we have built</h2>
      <ul>
        <li>
          <a href="https://nopeq.com" target="_blank" rel="noopener">
            NopeQ
          </a>
          : online booking and walk-in queues for salons, barbers, studios and clinics.
        </li>
        <li>
          <a href="https://repflint.com" target="_blank" rel="noopener">
            RepFlint
          </a>
          : gym management with a branded member app.
        </li>
        <li>A staff attendance and leave app for a consultancy client with two branches.</li>
        <li>
          <a href="/ravion-pos">Ravion POS</a>: our POS platform for shops, now in early access.
        </li>
      </ul>

      <h2>How we work</h2>
      <p>
        Every project starts with a free call and a written quotation. Custom work is paid 50% to start and 50% on launch, and clients own
        the code, data and domain once paid. See our <a href="/terms">Terms of Service</a> and{' '}
        <a href="/refund-policy">Refund &amp; Cancellation Policy</a>.
      </p>
    </LegalPage>
  );
}
