// Edit these before launch. Anything left empty is hidden on the site.

// Settings that live on the server, not in the build. /runtime-config.js is a plain file loaded
// before the app starts, so the Discord webhook can be set or changed without rebuilding.
const runtime = (typeof window !== 'undefined' && window.__AXIOM_CONFIG__) || {}

export const site = {
  name: 'Axiom',
  domain: 'axiom-il.co',
  email: 'hello@axiom-il.co', // placeholder: shown on the contact page and in the footer
  phone: '', // e.g. '+972-50-000-0000'
  whatsapp: '', // digits only with country code, e.g. '972500000000'
  // The contact form posts straight to this Discord webhook. Set it in /runtime-config.js on the
  // server (preferred), or in .env at build time (see .env.example). Either way it is readable
  // by anyone who opens the browser tools, so treat it as public: see README.
  discordWebhook: String(runtime.discordWebhook || import.meta.env.VITE_DISCORD_WEBHOOK_URL || '').trim(),
}
