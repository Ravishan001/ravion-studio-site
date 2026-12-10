import { CONTACT, COMPANY, POS_SUBSCRIPTION as P } from '../site-config';
import { LegalPage } from '../legal';

export const metadata = {
  title: 'Refund & Cancellation Policy | Ravion Studio',
  description: `When fees are refundable and how to cancel a project, a Ravion POS subscription or a care plan with ${COMPANY.legalName}.`,
  alternates: { canonical: '/refund-policy' },
};

const rs = (n) => `Rs. ${n.toLocaleString('en-US')}`;

export default function RefundPolicy() {
  return (
    <LegalPage title="Refund & Cancellation Policy" updated="11 December 2026">
      <p>
        This policy explains when {COMPANY.legalName} (&quot;Ravion Studio&quot;, &quot;we&quot;) refunds money and how you can cancel. It is part of our{' '}
        <a href="/terms">Terms of Service</a>. In short:
      </p>
      <ul>
        <li>Custom project advance: refunded in full if you cancel within 3 days of paying it.</li>
        <li>Ravion POS setup fee: refunded in full if you cancel before we start setting up your shop.</li>
        <li>Monthly fees (Ravion POS and care plans): no lock-in. Cancel any time before your next billing date.</li>
      </ul>

      <h2>1. Custom projects (websites, apps, systems, AI agents, automations)</h2>
      <ul>
        <li>Custom projects are paid 50% before work starts and 50% on launch, unless your quotation sets different milestones.</li>
        <li>
          <b>The advance is refunded in full if you ask us in writing to stop within 3 days of paying it.</b> Writing means WhatsApp or
          email to {CONTACT.email}.
        </li>
        <li>After those 3 days the advance is not refundable, because our team has started and is holding time for your project.</li>
        <li>
          If you stop a project later, you pay only for the milestones that are already due. We hand over the work finished so far once
          those are paid.
        </li>
        <li>Payments made on launch or for an approved milestone are not refundable, because that work has been delivered.</li>
      </ul>

      <h2>2. Ravion POS subscription</h2>
      <p>
        Ravion POS is our POS platform, hosted on our servers and offered as a monthly subscription: a one-time setup fee of{' '}
        {rs(P.setup)} and {rs(P.monthly)} a month.
      </p>
      <ul>
        <li>
          <b>Setup fee.</b> Refunded in full if you cancel before we start setting up your shop (adding your items, prices, receipt
          details and staff). Once setup has started it is not refundable, because the work has been done for you.
        </li>
        <li>
          <b>Monthly fee.</b> There is no minimum term. Cancel any time before your next billing date and you will not be charged again.
          We don&apos;t refund part of a month that has already started; you keep access until the end of the period you paid for.
        </li>
        <li>
          <b>Missed payments.</b> If a monthly payment fails or is not made, you have {P.graceDays} days to pay. After that your account is
          paused and the POS cannot be used until the payment is made. We don&apos;t delete your data when an account is paused, and access
          returns as soon as you pay.
        </li>
        <li>
          <b>Your data.</b> Your sales, stock and customer data are yours. If you cancel, ask us and we will export them for you.
        </li>
        <li>
          <b>Hardware</b> such as printers, scanners, phones and computers is not sold by us and is not covered by this policy.
        </li>
      </ul>

      <h2>3. Care plans</h2>
      <p>
        Monthly care plans (hosting, backups, updates, fixes and support) have no minimum term. Cancel any time before the next billing
        date. A month that has already started is not refunded.
      </p>

      <h2>4. How to cancel or ask for a refund</h2>
      <p>
        Message us on WhatsApp ({CONTACT.whatsappDisplay}), call {CONTACT.callDisplay} or email {CONTACT.email} with your name, business
        name and, if you have one, your reference number. We confirm every cancellation in writing. Approved refunds are paid back to the
        card or account you paid from, usually within 10 working days. Your bank may take longer to show it.
      </p>

      <h2>5. Problems with a payment</h2>
      <p>
        If you think you were charged by mistake, please contact us first. We will look into it and correct any error quickly, which is
        faster for you than a dispute through your bank.
      </p>
    </LegalPage>
  );
}
