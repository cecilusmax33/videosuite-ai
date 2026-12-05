import Link from 'next/link';
import { Shield, Coins, Check, ArrowLeft } from 'lucide-react';
import { PACKS, type PackId } from '@/lib/credits';

// Read the Stripe Payment Link env vars at request time so links added in
// the Vercel dashboard take effect without a code change.
export const dynamic = 'force-dynamic';

const LINK_ENV: Record<PackId, string | undefined> = {
  starter: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER,
  pro: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO,
  power: process.env.NEXT_PUBLIC_STRIPE_LINK_POWER,
};

const PACK_ORDER: PackId[] = ['starter', 'pro', 'power'];

const PACK_BLURBS: Record<PackId, string> = {
  starter: 'Enough for a script coverage pass and a round of editing help.',
  pro: 'For regular agent sessions across Premiere, DaVinci, and script coverage.',
  power: 'For heavy users and small teams chatting with the agents every day.',
};

export default function BuyPage() {
  return (
    <div className="min-h-screen bg-dark-900 text-slate-100">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-dark-300 hover:text-white mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to VideoSuite AI
        </Link>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4">
            <Coins className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">AI Credit Packs</h1>
          <p className="text-sm text-dark-300 max-w-xl mx-auto leading-relaxed">
            The dashboard, documents, and member portal are free. The AI agents —
            script coverage, Premiere Pro, DaVinci Resolve, filmmaker meetup, and PDF Buddy — run on credits.
            <span className="text-dark-100 font-semibold"> 1 credit = 1 AI action.</span>
            Buy once, use them whenever. No subscription, credits don&apos;t expire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {PACK_ORDER.map((packId) => {
            const pack = PACKS[packId];
            const link = LINK_ENV[packId];
            const isPro = packId === 'pro';
            const perCredit = (pack.priceUsd / pack.credits) * 100;
            return (
              <div
                key={packId}
                className={`relative rounded-2xl p-6 border shadow-xl flex flex-col ${
                  isPro
                    ? 'bg-dark-800 border-violet-500/60 shadow-violet-500/10'
                    : 'bg-dark-800/80 border-dark-700'
                }`}
              >
                {isPro && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-500 text-dark-900">
                    Best value
                  </span>
                )}
                <h2 className="text-lg font-bold text-white">{pack.name}</h2>
                <p className="text-xs text-dark-300 mt-1 mb-5 min-h-[2rem]">{PACK_BLURBS[packId]}</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-4xl font-bold text-white">${pack.priceUsd}</span>
                  <span className="text-xs text-dark-300">one-time</span>
                </div>
                <p className="text-sm text-violet-300 font-semibold mb-1">{pack.credits} credits</p>
                <p className="text-xs text-dark-400 mb-6">
                  {perCredit.toFixed(1)}¢ per AI action
                </p>
                <ul className="space-y-2 mb-6 text-xs text-dark-200">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    Works with all five AI agents
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    License key delivered on screen after payment
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    Credits never expire
                  </li>
                </ul>
                {link ? (
                  <a
                    href={link}
                    className={`mt-auto block text-center px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
                      isPro
                        ? 'bg-violet-600 text-white hover:bg-violet-500 shadow-lg shadow-violet-500/20'
                        : 'bg-dark-700 text-white border border-dark-600 hover:bg-dark-600'
                    }`}
                  >
                    Buy {pack.name} — ${pack.priceUsd}
                  </a>
                ) : (
                  <button
                    disabled
                    className="mt-auto block w-full px-5 py-3 rounded-xl font-semibold text-sm bg-dark-700/60 text-dark-400 border border-dark-700 cursor-not-allowed"
                  >
                    Checkout opening soon
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-dark-800/80 rounded-2xl border border-dark-700 p-6">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-violet-400" />
            How it works
          </h3>
          <ol className="space-y-2 text-xs text-dark-300 leading-relaxed list-none">
            <li><span className="text-dark-100 font-semibold">1.</span> Pay once with any major card — no account, no subscription.</li>
            <li><span className="text-dark-100 font-semibold">2.</span> Your license key appears on the confirmation screen right after payment. <span className="text-dark-100 font-semibold">Save it somewhere safe</span> — it&apos;s how the app knows your balance.</li>
            <li><span className="text-dark-100 font-semibold">3.</span> Paste the key into the license bar at the top of any agent chat in the app. Each AI action spends 1 credit, and your remaining balance shows right in the app.</li>
          </ol>
        </div>
      </main>
    </div>
  );
}
