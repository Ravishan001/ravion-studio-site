// Starts a Ravion POS subscription: checks the customer's details and returns the signed
// PayHere Recurring API form fields. The browser then posts them to PayHere, where
// the customer enters their card. The merchant secret never leaves the server.
//
// Env (Cloudflare → Settings → Variables and Secrets):
//   PAYHERE_MERCHANT_ID      your PayHere Merchant ID
//   PAYHERE_MERCHANT_SECRET  the Merchant Secret for www.ravionstudio.com (add as a Secret)
//   PAYHERE_SANDBOX          "true" to test with sandbox.payhere.lk, leave empty when live

import { createHash } from 'node:crypto';
import { POS_SUBSCRIPTION } from '../../../site-config';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SITE = 'https://www.ravionstudio.com';
const md5 = (s) => createHash('md5').update(s).digest('hex').toUpperCase();

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 10;
}

const clean = (v, max) =>
  String(v ?? '')
    .replace(/[\u0000-\u001f<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

export async function POST(req) {
  const merchantId = process.env.PAYHERE_MERCHANT_ID;
  const secret = process.env.PAYHERE_MERCHANT_SECRET;
  if (!merchantId || !secret) {
    return Response.json({ ok: false, reason: 'not-configured' }, { status: 503 });
  }

  const ip = (req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  if (limited(ip)) return Response.json({ ok: false, reason: 'too-many' }, { status: 429 });

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, reason: 'bad-request' }, { status: 400 });
  }

  const d = {
    first_name: clean(body.firstName, 50),
    last_name: clean(body.lastName, 50),
    business: clean(body.business, 80),
    email: clean(body.email, 100),
    phone: clean(body.phone, 20).replace(/[^\d+]/g, ''),
    address: clean(body.address, 120),
    city: clean(body.city, 50),
  };

  const errors = [];
  if (!d.first_name) errors.push('firstName');
  if (!d.last_name) errors.push('lastName');
  if (!d.business) errors.push('business');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.push('email');
  if (!/^\+?\d{9,15}$/.test(d.phone)) errors.push('phone');
  if (!d.address) errors.push('address');
  if (!d.city) errors.push('city');
  if (body.agree !== true) errors.push('agree');
  if (errors.length) return Response.json({ ok: false, reason: 'invalid', fields: errors }, { status: 400 });

  const p = POS_SUBSCRIPTION;
  const amount = p.monthly.toFixed(2);
  const currency = 'LKR';
  const orderId = `RVPOS-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const hash = md5(merchantId + orderId + amount + currency + md5(secret));

  const sandbox = process.env.PAYHERE_SANDBOX === 'true';
  return Response.json({
    ok: true,
    action: sandbox ? 'https://sandbox.payhere.lk/pay/checkout' : 'https://www.payhere.lk/pay/checkout',
    fields: {
      merchant_id: merchantId,
      return_url: `${SITE}/ravion-pos/thanks?order=${orderId}`,
      cancel_url: `${SITE}/ravion-pos?cancelled=1#subscribe`,
      notify_url: `${SITE}/api/payhere/notify`,
      first_name: d.first_name,
      last_name: d.last_name,
      email: d.email,
      phone: d.phone,
      address: d.address,
      city: d.city,
      country: 'Sri Lanka',
      order_id: orderId,
      items: 'Ravion POS platform (monthly)',
      currency,
      recurrence: '1 Month',
      duration: 'Forever',
      amount,
      startup_fee: p.setup.toFixed(2),
      custom_1: d.business,
      custom_2: 'pos-monthly',
      hash,
    },
  });
}
