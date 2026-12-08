// Realistic phone mockups of the Ravion POS mobile app (pure HTML/CSS, no images).

function StatusBar() {
  return (
    <div className="ph-status">
      <span className="ph-time">9:41</span>
      <span className="ph-island" />
      <span className="ph-icons">
        <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
        <svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.2c2.2 0 4.2.8 5.7 2.2l1.2-1.2A9.6 9.6 0 0 0 7.5.5 9.6 9.6 0 0 0 .6 3.2l1.2 1.2a8 8 0 0 1 5.7-2.2zm0 3.3c1.3 0 2.5.5 3.4 1.3l1.2-1.2a6.4 6.4 0 0 0-9.2 0l1.2 1.2c.9-.8 2.1-1.3 3.4-1.3zm0 3.3c-.5 0-.9.2-1.2.5l1.2 1.2 1.2-1.2c-.3-.3-.7-.5-1.2-.5z" /></svg>
        <span className="ph-batt"><span /></span>
      </span>
    </div>
  );
}

function TabBar({ active }) {
  const tabs = [
    ['Bill', 'M4 5h16v14H4zM8 9h8M8 13h5'],
    ['Stock', 'M4 8l8-4 8 4-8 4zM4 8v8l8 4 8-4V8M12 12v8'],
    ['Reports', 'M5 19V11M12 19V5M19 19v-6'],
    ['More', 'M5 12h.01M12 12h.01M19 12h.01'],
  ];
  return (
    <div className="ph-tabs">
      {tabs.map(([n, d]) => (
        <span key={n} className={n === active ? 'is-on' : ''}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {n}
        </span>
      ))}
    </div>
  );
}

const ITEMS = [
  ['Milk powder 400g', 2, 1180],
  ['Basmati rice 1kg', 1, 640],
  ['Coconut oil 750ml', 1, 890],
  ['Dhal 500g', 2, 195],
];
const rs = (n) => `Rs. ${n.toLocaleString('en-US')}`;
const total = ITEMS.reduce((s, [, q, p]) => s + q * p, 0);

export function BillPhone() {
  return (
    <div className="ph ph-front">
      <span className="ph-btn ph-btn-a" />
      <span className="ph-btn ph-btn-b" />
      <span className="ph-btn ph-btn-c" />
      <div className="ph-screen">
        <StatusBar />
        <div className="ph-app">
          <div className="ph-head">
            <div>
              <p className="ph-shop">Nimal Stores</p>
              <p className="ph-title">New bill</p>
            </div>
            <span className="ph-avatar">N</span>
          </div>
          <div className="ph-search">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            <span>Search or scan item</span>
            <svg className="ph-scan" width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3M7 8v8M10 8v8M13 8v8M16 8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </div>
          <ul className="ph-items">
            {ITEMS.map(([n, q, p]) => (
              <li key={n}>
                <span className="ph-qty">{q}×</span>
                <span className="ph-name">{n}</span>
                <b>{rs(q * p)}</b>
              </li>
            ))}
          </ul>
          <div className="ph-sum">
            <div><span>Discount</span><span>– Rs. 0</span></div>
            <div className="ph-total"><span>Total</span><b>{rs(total)}</b></div>
          </div>
          <div className="ph-pay">
            <span className="ph-pay-alt">Card</span>
            <span className="ph-pay-main">Cash · Print receipt</span>
          </div>
        </div>
        <TabBar active="Bill" />
      </div>
    </div>
  );
}

export function ReportPhone() {
  const bars = [38, 52, 44, 70, 58, 86, 64];
  return (
    <div className="ph ph-back">
      <div className="ph-screen">
        <StatusBar />
        <div className="ph-app">
          <p className="ph-shop">Today</p>
          <p className="ph-big">Rs. 48,350</p>
          <p className="ph-up">▲ 12% vs last Tuesday · 62 bills</p>
          <div className="ph-chart">
            {bars.map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} className={i === 5 ? 'is-on' : ''} />
            ))}
          </div>
          <div className="ph-card"><span>Cash</span><b>Rs. 31,200</b></div>
          <div className="ph-card"><span>Card</span><b>Rs. 17,150</b></div>
          <div className="ph-card ph-warn"><span>Low stock</span><b>4 items</b></div>
        </div>
        <TabBar active="Reports" />
      </div>
    </div>
  );
}
