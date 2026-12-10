import { COMPANY } from './site-config';

// One entity block and one set of legal links, used in every footer so all pages match.
export const LEGAL_LINKS = [
  ['/about', 'About'],
  ['/terms', 'Terms of Service'],
  ['/refund-policy', 'Refund & Cancellation'],
  ['/privacy', 'Privacy policy'],
  ['/ravishan-tennakoon/', `Founder: ${COMPANY.founder}`],
];

export function EntityLine() {
  return (
    <p className="entity-line">
      <b>{COMPANY.legalName}</b>, {COMPANY.kind}. Registered office: {COMPANY.addressLine}. Delivery team in {COMPANY.delivery}.
    </p>
  );
}

export function LegalBottom() {
  return (
    <div className="wrap footer-bottom legal-bottom">
      <EntityLine />
      <div className="legal-row">
        <p>
          © {new Date().getFullYear()} {COMPANY.legalName}
        </p>
        <nav className="legal-links" aria-label="Legal">
          {LEGAL_LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

// Simple header/footer for the plain legal pages (/about, /terms, /refund-policy, /privacy).
export function LegalPage({ title, updated, children }) {
  return (
    <main className="legal">
      <div className="legal-wrap">
        <a className="legal-back" href="/">
          ← Ravion Studio
        </a>
        <h1>{title}</h1>
        {updated && <p className="legal-updated">Last updated: {updated}</p>}
        {children}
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
