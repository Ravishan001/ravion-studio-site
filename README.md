# Ravion Studio website

Next.js site for Ravion Studio: live AI chat demo, services, savings calculator, work,
process, pricing (LKR / USD), FAQ, contact form, English / Sinhala.

## Edit your details

Everything you will change lives in two files:

- `app/site-config.js`: WhatsApp number, email, prices, projects, webhooks
- `app/content.js`: all English and Sinhala text, and the demo chat answers

Project screenshots: put an image in `public/work/` (for example `kandara.jpg`)
and add `image: '/work/kandara.jpg'` to that project in `site-config.js`.

## Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Put it online (Vercel)

1. Create a new GitHub repo (for example `ravion-studio-site`) and push this folder.
2. On vercel.com: Add New → Project → import the repo → Deploy. No settings needed.
3. Domain: Project → Settings → Domains → add `ravionstudio.com`, then copy the DNS
   records Vercel shows into your domain registrar's DNS settings.

## Turn on the real AI chat (Google Gemini)

1. Get a free API key at https://aistudio.google.com/apikey (free tier, limits apply).
2. On your computer: create a file `.env.local` in this folder with
   `GEMINI_API_KEY=your-key-here`, then restart `npm run dev`.
3. On Vercel: Settings → Environment Variables → add `GEMINI_API_KEY` → redeploy.
   Optional: `GEMINI_MODEL` to use another Gemini model (default `gemini-3.8-flash`; `gemini-3.5-flash-lite` is lighter and also on the free tier).

Never put the key in the code or in a `NEXT_PUBLIC_` variable.

### Train the assistant

Everything the AI knows is in `app/knowledge.js` (plus the prices and projects in
`app/site-config.js`). Add facts, rules and answers there in plain English and
redeploy. The rules for how it talks (short replies, Sinhala/English, never invent
prices) are in `buildSystemPrompt` in the same file.

Without a key (or if the AI is down), the chat uses the built-in answers in
`demoReply` inside `app/content.js`.

Optional: set `NEXT_PUBLIC_CHAT_WEBHOOK` to an n8n webhook instead, which must
return `{ "reply": "..." }`.

## Contact form to Google Sheets (optional)

Add `NEXT_PUBLIC_CONTACT_WEBHOOK` the same way (n8n Webhook → Google Sheets
→ WhatsApp / email alert). Without it, the form opens WhatsApp with the
message filled in.

## See website chats yourself (Google Sheet + email)

Every website chat is saved to a Google Sheet that only you can see. When a visitor
taps "Continue on WhatsApp", their WhatsApp message carries a short code like
`Ref: RV-7K3QD`, and you get an email with the full website chat for that code.

1. Create a Google Sheet (e.g. "Ravion website chats").
2. Extensions → Apps Script → paste `google-apps-script/chat-log.gs`.
   Change `SECRET` to a long random word and check `OWNER_EMAIL`. Save.
3. Choose the `setup` function → Run → allow the permissions.
4. Deploy → New deployment → type Web app → Execute as: Me, Who has access: Anyone → Deploy.
   Copy the Web app URL.
5. In Vercel → Settings → Environment Variables add:
   `CHAT_LOG_WEBHOOK` = the Web app URL, `CHAT_LOG_SECRET` = the same SECRET. Redeploy.

## Deploy on Cloudflare Workers

The site runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`). Config lives in `wrangler.jsonc` and `open-next.config.ts`.

- Local dev: `npm run dev` (normal Next.js)
- Test in the Workers runtime: `npm run preview` (put local secrets in `.dev.vars`, which is ignored by git)
- Deploy by hand: `npm run deploy` (needs `npx wrangler login` once)

Automatic deploys: Cloudflare dashboard → Workers & Pages → Create → Import a repository → this repo.
Build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`.

Runtime secrets (Settings → Variables and Secrets): `GEMINI_API_KEY`, `CHAT_LOG_WEBHOOK`, `CHAT_LOG_SECRET`, optional `GEMINI_MODEL`, `GEMINI_FALLBACK_MODELS`.
`NEXT_PUBLIC_*` values are read at build time, so add those under Settings → Build → Variables.

## Ravion POS subscription payments (PayHere)

The `/ravion-pos` page sells Ravion POS as a monthly card subscription (setup fee + monthly charge).
Prices and what is included live in `POS_SUBSCRIPTION` in `app/site-config.js`.

Card payments use PayHere's Recurring API. Until the variables below are set, the page still shows,
and the form asks visitors to message you on WhatsApp instead.

1. Open a PayHere business account and get **Recurring Billing** enabled.
2. PayHere → Integrations → add the domain `www.ravionstudio.com` → copy the **Merchant ID** and **Merchant Secret**.
3. Cloudflare → Workers → ravion-studio-site → Settings → Variables and Secrets:
   - `PAYHERE_MERCHANT_ID` = your Merchant ID
   - `PAYHERE_MERCHANT_SECRET` = your Merchant Secret (type: Secret)
   - `PAYHERE_SANDBOX` = `true` while testing with a sandbox merchant, then delete it to go live
   - optional `SUBSCRIPTION_WEBHOOK` (+ `SUBSCRIPTION_WEBHOOK_SECRET`): a URL (Apps Script / n8n) that receives every verified payment as JSON
4. Redeploy with `npx opennextjs-cloudflare deploy`.

PayHere calls `/api/payhere/notify` after the first payment and every monthly charge; the route checks the
signature before trusting it. PayHere also emails you about each payment. Cancel or retry subscriptions
in the PayHere dashboard (Subscriptions).
