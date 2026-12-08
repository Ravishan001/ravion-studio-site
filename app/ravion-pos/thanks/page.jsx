import { CONTACT } from '../../site-config';
import { waLink } from '../../services/data';
import { SvcHeader, SvcFooter, Icon } from '../../services/chrome';

export const metadata = {
  title: 'Thank you | Ravion POS',
  robots: { index: false, follow: false },
};

export default async function Thanks({ searchParams }) {
  const sp = (await searchParams) || {};
  const order = /^RVPOS-[A-Z0-9]{4,20}$/.test(sp.order || '') ? sp.order : '';
  return (
    <>
      <SvcHeader />
      <main>
        <section className="svc-hero svc-hero-sm">
          <div className="wrap rpos-thanks">
            <p className="svc-kicker">
              <Icon name="check" size={18} /> Ravion POS
            </p>
            <h1>Thank you for subscribing</h1>
            <p className="svc-intro">
              PayHere will email you a receipt once the payment goes through. We will call you within one working day to set up Ravion POS for
              your shop.
            </p>
            {order && (
              <p className="svc-intro">
                Your reference: <b>{order}</b>
              </p>
            )}
            <div className="svc-ctas">
              <a
                className="btn btn-sun"
                href={waLink(`Hi, I just subscribed to Ravion POS.${order ? ` Ref: ${order}` : ''}`)}
                target="_blank"
                rel="noopener"
              >
                <Icon name="wa" size={18} /> Message us on WhatsApp
              </a>
              <a className="btn btn-line-light" href="/">
                Back to Ravion Studio
              </a>
            </div>
            <p className="svc-pricecard-note">No receipt from PayHere? The payment may not have gone through. Email {CONTACT.email} or WhatsApp us.</p>
          </div>
        </section>
      </main>
      <SvcFooter />
    </>
  );
}
