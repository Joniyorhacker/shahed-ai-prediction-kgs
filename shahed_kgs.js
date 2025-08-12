import React from "react";

// Starter single-file React component (Tailwind CSS assumed available) // Replace the NAME constant with the exact site name you want to show.

const NAME = "Shahed Ai Pre prediction"; // site title const DOMAIN = "shahedaiprediction.com"; // change if you prefer another domain const TELEGRAM_LINK = "https://t.me/shahedbintarek"; const LOGIN_PASSWORD = "KGS"; // demo login password (do not store plaintext in production)

export default function StarterSite() { return ( <div className="min-h-screen bg-neutral-50 text-slate-900 p-6"> <header className="max-w-4xl mx-auto flex items-center justify-between py-6"> <h1 className="text-3xl font-extrabold tracking-tight">{NAME}</h1> <nav className="space-x-4 text-sm"> <a className="hover:underline">Home</a> <a className="hover:underline">VIP</a> <a className="hover:underline">Telegram</a> </nav> </header>

<main className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <div>
        <h2 className="text-2xl font-bold mb-2">AI Prediction Dashboard</h2>
        <p className="text-sm text-slate-600 mb-4">Simple demo layout for showing period-based predictions and a VIP signup CTA. This is a static front-end template — no real predictions or deposits included.</p>

        <div className="space-y-3">
          <div className="p-4 border rounded-lg">
            <div className="text-xs text-slate-500">Period</div>
            <div className="text-lg font-semibold">10884</div>
            <div className="mt-2 text-xs text-slate-500">Prediction</div>
            <div className="text-xl font-bold">SMALL 1</div>
            <div className="mt-3 text-xs text-amber-700">Result: Waiting...</div>
          </div>

          <div className="p-4 bg-slate-50 border rounded-lg flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500">Balance (demo)</div>
              <div className="text-xl font-bold">৳500</div>
            </div>
            <div>
              <button className="px-4 py-2 rounded-md bg-blue-600 text-white">Deposit</button>
            </div>
          </div>

          <div className="p-4 border rounded-lg">
            <div className="text-sm">Share & Join</div>
            <div className="mt-2 flex gap-2">
              <a className="px-3 py-2 border rounded-md text-sm">Telegram</a>
              <a className="px-3 py-2 border rounded-md text-sm">WhatsApp</a>
            </div>
          </div>
        </div>

      </div>

      <div className="p-4 border rounded-lg bg-gradient-to-tr from-white to-slate-50 text-center">
        <div className="text-sm text-slate-500">VIP Dashboard</div>
        <div className="text-3xl font-extrabold mt-2">Get VIP Signals</div>
        <p className="text-xs text-slate-600 mt-2">Unlimited signals, Telegram support, and a private dashboard.</p>
        <div className="mt-4">
          <button className="px-4 py-2 rounded-md bg-amber-500 text-white">Join VIP</button>
        </div>

        <div className="mt-6 text-xs text-rose-600">Important: This demo does not include real prediction logic or payment processors. Use responsibly.</div>
      </div>
    </section>

    <section className="mt-6">
      <h3 className="text-lg font-semibold">Footer / Admin Notes</h3>
      <ul className="mt-2 text-sm text-slate-600 space-y-1">
        <li>- Edit the NAME constant to set your site title.</li>
        <li>- To deploy: build with Vite/Next/Create React App and host on Render / Netlify / Vercel.</li>
        <li>- For payments use official gateways only (Stripe, PayPal) — do not accept raw card numbers in forms.</li>
        <li>- If you want live predictions, we should discuss legal and ethical risks and implement proper backend + disclaimers.</li>
      </ul>
    </section>
  </main>

  <footer className="max-w-4xl mx-auto text-center text-xs text-slate-500 py-6">© {new Date().getFullYear()} {NAME} — Demo site. Not financial advice.</footer>
</div>

); }

