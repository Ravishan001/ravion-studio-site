// PayHere calls this URL (server to server) after the first payment and after every
// monthly charge. We check the signature, then pass the event on to your own record
// (an optional webhook such as a Google Apps Script or n8n URL).
// PayHere also emails you about every payment, so this is a second record, not the only one.
//
// Env: PAYHERE_MERCHANT_ID, PAYHERE_MERCHANT_SECRET (same as checkout)
//      SUBSCRIPTION_WEBHOOK  optional URL that receives verified events as JSON
//      SUBSCRIPTION_WEBHOOK_SECRET optional, sent along so the receiver can check it

import { createHash } from 'node:crypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const md5 = (s) => createHash('md5').update(s).digest('hex').toUpperCase();

const STATUS = { 2: 'success', 0: 'pending', '-1': 'cancelled', '-2': 'failed', '-3': 'chargedback' };

export async function POST(req) {
  const merchantId = process.env.PAYHERE_MERCHANT_ID;
  const secret = process.env.PAYHERE_MERCHANT_SECRET;
  if (!merchantId || !secret) return new Response('not configured', { status: 503 });

  let form;
  try {
    form = await req.formData();
  } catch {
    return new Response('bad request', { status: 400 });
  }
  const f = (k) => String(form.get(k) ?? '');

  const expected = md5(f('merchant_id') + f('order_id') + f('payhere_amount') + f('payhere_currency') + f('status_code') + md5(secret));
  if (f('merchant_id') !== merchantId || f('md5sig') !== expected) {
    console.warn('[payhere] signature mismatch for order', f('order_id'));
    return new Response('invalid signature', { status: 400 });
  }

  const event = {
    secret: process.env.SUBSCRIPTION_WEBHOOK_SECRET || '',
    source: 'payhere',
    order_id: f('order_id'),
    payment_id: f('payment_id'),
    subscription_id: f('subscription_id'),
    message_type: f('message_type'),
    status: STATUS[f('status_code')] || f('status_code'),
    amount: f('payhere_amount'),
    currency: f('payhere_currency'),
    business: f('custom_1'),
    plan: f('custom_2'),
    next_charge: f('item_rec_date_next'),
    installments_paid: f('item_rec_install_paid'),
    subscription_status: { 0: 'active', '-1': 'cancelled', 1: 'completed' }[f('item_rec_status')] || f('item_rec_status'),
    card: f('card_no'),
    method: f('method'),
    at: new Date().toISOString(),
  };
  console.log('[payhere]', event.message_type, event.order_id, event.status, event.amount);

  const hook = process.env.SUBSCRIPTION_WEBHOOK;
  if (hook) {
    try {
      await fetch(hook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event),
        signal: AbortSignal.timeout(10000),
      });
    } catch (err) {
      console.error('[payhere] webhook failed', err.message);
    }
  }

  return new Response('ok');
}
