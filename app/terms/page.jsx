import { CONTACT, COMPANY, POS_SUBSCRIPTION as P } from '../site-config';
import { LegalPage } from '../legal';

export const metadata = {
  title: 'Terms of Service | Ravion Studio',
  description: `The terms for projects, Ravion POS subscriptions and care plans from ${COMPANY.legalName}.`,
  alternates: { canonical: '/terms' },
};

const rs = (n) => `Rs. ${n.toLocaleString('en-US')}`;

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="11 December 2026">
      <p>
        These terms apply when you buy a service from {COMPANY.legalName}, {COMPANY.kind} with its registered office at{' '}
        {COMPANY.addressLine} (&quot;Ravion Studio&quot;, &quot;we&quot;, &quot;us&quot;). Our delivery team works from {COMPANY.delivery}. By paying a
        quotation, subscribing to Ravion POS or starting a care plan, you (&quot;the client&quot;) agree to these terms.
      </p>

      <h2>1. What we provide</h2>
      <ul>
        <li>
          <b>Custom projects:</b> websites, online stores, mobile apps, management and POS systems, AI agents and automations, built to a
          written quotation.
        </li>
        <li>
          <b>Ravion POS:</b> our POS platform, hosted on our servers and set up for your shop, used through the web and mobile app as a
          monthly subscription.
        </li>
        <li>
          <b>Care plans:</b> monthly hosting, backups, security updates, fixes and small changes for software we built.
        </li>
      </ul>

      <h2>2. Quotations and scope</h2>
      <p>
        Each custom project has a written quotation listing what is included, the price and the payment milestones. Work outside the
        quotation is quoted separately before we do it. Prices on our website are starting prices; the quotation is the final price.
      </p>

      <h2>3. Payments</h2>
      <ul>
        <li>Custom projects: 50% before work starts and 50% on launch, unless the quotation sets other milestones.</li>
        <li>
          Ravion POS: a one-time setup fee of {rs(P.setup)}, then {rs(P.monthly)} a month, billed to your card on the same date each month.
        </li>
        <li>Care plans: billed monthly.</li>
        <li>Clients in Sri Lanka are billed in LKR; clients abroad are billed in USD. Prices do not include hardware.</li>
        <li>
          Refunds and cancellations follow our <a href="/refund-policy">Refund &amp; Cancellation Policy</a>.
        </li>
      </ul>

      <h2>4. Ravion POS subscription</h2>
      <ul>
        <li>There is no minimum term. You can cancel any time before your next billing date.</li>
        <li>
          If a payment is missed, you have {P.graceDays} days to pay. After that we pause the account until payment is made. Paused accounts
          keep their data.
        </li>
        <li>
          The platform remains ours. Your subscription gives your business the right to use it while the subscription is active. You may
          not copy, resell or reverse engineer it.
        </li>
        <li>
          Your sales, stock and customer data belong to you. We use it only to run the service for you, and we export it for you on request.
        </li>
        <li>
          We keep the service running and backed up, and tell you in advance about planned maintenance. We may add or change features;
          we will not remove a core feature you rely on (billing, stock, reports) without notice.
        </li>
      </ul>

      <h2>5. Ownership of custom work</h2>
      <p>
        When a custom project is paid in full, you own the code, content and data we created for it, and your domain stays in your name.
        Until then, we keep ownership of work not yet paid for. We may reuse general tools and know-how that are not specific to your
        business, and we may mention the project in our portfolio unless you ask us not to.
      </p>

      <h2>6. What we need from you</h2>
      <p>
        Accurate information, the content and access we ask for (logos, photos, product lists, accounts), and replies within a reasonable
        time. Delays in these move the delivery date. You are responsible for having the right to use the content you give us.
      </p>

      <h2>7. Acceptable use</h2>
      <p>
        You may not use what we build, or Ravion POS, for anything illegal, for spam, or to sell restricted or prohibited goods. We may
        suspend a service that is being used this way.
      </p>

      <h2>8. Warranty and support</h2>
      <p>
        We fix bugs in work we delivered when they are reported within 30 days of launch, at no charge. After that, fixes are covered by a
        care plan or quoted separately. We do our best to keep services available but cannot promise they will never be interrupted,
        for example by internet, hosting or third-party outages.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect or consequential losses such as lost profit or lost business. Our
        total liability for any claim is limited to the amount you paid us for the service concerned in the 12 months before the claim.
      </p>

      <h2>10. Ending a service</h2>
      <p>
        Either side may end a project or subscription by written notice. You pay for work done and periods already started, as set out in
        the Refund &amp; Cancellation Policy. We may end a service if payments remain unpaid or these terms are seriously broken.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of the State of {COMPANY.state}, USA. We will always try to settle any disagreement by talking
        to you first.
      </p>

      <h2>12. Changes and contact</h2>
      <p>
        We may update these terms and will show the new date at the top of this page. Changes do not affect work already paid for.
        Questions: {CONTACT.email}, WhatsApp {CONTACT.whatsappDisplay}, or call {CONTACT.callDisplay}.
      </p>
    </LegalPage>
  );
}
