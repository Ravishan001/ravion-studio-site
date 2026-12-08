'use client';

import { useState } from 'react';

const FIELDS = [
  ['firstName', 'First name', 'given-name', 'text'],
  ['lastName', 'Last name', 'family-name', 'text'],
  ['business', 'Shop / business name', 'organization', 'text'],
  ['phone', 'Phone (WhatsApp)', 'tel', 'tel'],
  ['email', 'Email (for receipts)', 'email', 'email'],
  ['address', 'Shop address', 'street-address', 'text'],
  ['city', 'City', 'address-level2', 'text'],
];

export default function SubscribeForm({ cancelled, minMonths, waHref }) {
  const [v, setV] = useState({});
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bad, setBad] = useState([]);
  const [msg, setMsg] = useState(cancelled ? 'The payment was cancelled. Nothing was charged. You can try again below.' : '');

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    setBad([]);
    try {
      const res = await fetch('/api/payhere/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, agree }),
      });
      const data = await res.json().catch(() => ({}));
      if (!data.ok) {
        if (data.reason === 'invalid') {
          setBad(data.fields || []);
          setMsg('Please check the highlighted fields.');
        } else if (data.reason === 'not-configured') {
          setMsg('Card payments open soon. Please message us on WhatsApp and we will set you up.');
        } else if (data.reason === 'too-many') {
          setMsg('Too many tries. Please wait a few minutes, or message us on WhatsApp.');
        } else {
          setMsg('Something went wrong. Please try again, or message us on WhatsApp.');
        }
        setBusy(false);
        return;
      }
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = data.action;
      for (const [k, val] of Object.entries(data.fields)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = k;
        input.value = val;
        form.appendChild(input);
      }
      document.body.appendChild(form);
      form.submit();
    } catch {
      setMsg('Could not connect. Please check your internet and try again.');
      setBusy(false);
    }
  }

  return (
    <form className="rpos-form" onSubmit={submit} noValidate>
      {FIELDS.map(([name, label, auto, type]) => (
        <label key={name} className={`rpos-field ${name === 'address' ? 'is-wide' : ''} ${bad.includes(name) ? 'is-bad' : ''}`}>
          <span>{label}</span>
          <input
            name={name}
            type={type}
            autoComplete={auto}
            required
            value={v[name] || ''}
            onChange={(e) => setV((s) => ({ ...s, [name]: e.target.value }))}
            aria-invalid={bad.includes(name) || undefined}
          />
        </label>
      ))}
      <label className={`rpos-agree ${bad.includes('agree') ? 'is-bad' : ''}`}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>
          I agree to the monthly charge on my card, the {minMonths}-month minimum term and the <a href="/privacy">privacy policy</a>.
        </span>
      </label>
      {msg && (
        <p className="rpos-msg" role="status">
          {msg}
        </p>
      )}
      <button type="submit" className="btn btn-sun btn-block" disabled={busy}>
        {busy ? 'Opening secure payment…' : 'Continue to secure card payment'}
      </button>
      <p className="rpos-form-note">
        Payments by PayHere (Visa, Mastercard, Amex). Prefer to talk first?{' '}
        <a href={waHref} target="_blank" rel="noopener">
          WhatsApp us
        </a>
        .
      </p>
    </form>
  );
}
