'use client';

import { useState } from 'react';
import { CONTACT } from '../site-config';

// Early access: the details open in WhatsApp as a message. Nothing is sent until the visitor presses send.
// When card subscriptions open (Stripe), this form becomes the checkout.
const FIELDS = [
  ['firstName', 'First name', 'given-name', 'text'],
  ['lastName', 'Last name', 'family-name', 'text'],
  ['business', 'Shop / business name', 'organization', 'text'],
  ['phone', 'Phone (WhatsApp)', 'tel', 'tel'],
  ['email', 'Email', 'email', 'email'],
  ['city', 'City', 'address-level2', 'text'],
];

export default function SubscribeForm() {
  const [v, setV] = useState({});
  const [agree, setAgree] = useState(false);
  const [bad, setBad] = useState([]);

  function submit(e) {
    e.preventDefault();
    const val = (k) => (v[k] || '').trim();
    const errors = FIELDS.map(([k]) => k).filter((k) => !val(k));
    if (val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email'))) errors.push('email');
    if (!agree) errors.push('agree');
    setBad(errors);
    if (errors.length) return;
    const text = [
      'Hi, I want early access to Ravion POS.',
      `Name: ${val('firstName')} ${val('lastName')}`,
      `Business: ${val('business')}`,
      `Phone: ${val('phone')}`,
      `Email: ${val('email')}`,
      `City: ${val('city')}`,
    ].join('\n');
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }

  return (
    <form className="rpos-form" onSubmit={submit} noValidate>
      {FIELDS.map(([name, label, auto, type]) => (
        <label key={name} className={`rpos-field ${bad.includes(name) ? 'is-bad' : ''}`}>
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
          I have read the <a href="/terms">Terms of Service</a>, the <a href="/refund-policy">Refund &amp; Cancellation Policy</a> and the{' '}
          <a href="/privacy">Privacy Policy</a>.
        </span>
      </label>
      {bad.length > 0 && (
        <p className="rpos-msg" role="status">
          Please check the highlighted fields.
        </p>
      )}
      <button type="submit" className="btn btn-sun btn-block">
        Send on WhatsApp
      </button>
      <p className="rpos-form-note">
        Opens WhatsApp with your details filled in. Nothing is sent until you press send. Or email {CONTACT.email}.
      </p>
    </form>
  );
}
