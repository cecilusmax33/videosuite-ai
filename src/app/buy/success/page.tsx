'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Copy, Check, RefreshCw, KeyRound, ArrowRight } from 'lucide-react';

function SuccessInner() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [state, setState] = useState<'loading' | 'found' | 'pending' | 'missing'>('loading');
  const [licenseKey, setLicenseKey] = useState('');
  const [packName, setPackName] = useState('');
  const [balance, setBalance] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!sessionId) {
      setState('missing');
      return;
    }
    let cancelled = false;
    setState('loading');
    (async () => {
      try {
        const res = await fetch(
          `/api/credits/key-for-session?session_id=${encodeURIComponent(sessionId)}`
        );
        const data = await res.json();
        if (cancelled) return;
        if (data.success) {
          setLicenseKey(data.key);
          setPackName(data.pack);
          setBalance(data.balance);
          setState('found');
          // Save it locally too, so the app picks it up without pasting.
          try {
            window.localStorage.setItem('vs_license_key', data.key);
          } catch {
            // storage unavailable — buyer still has the key on screen
          }
        } else {
          setState('pending');
        }
      } catch {
        if (!cancelled) setState('pending');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sessionId, attempt]);

  const copyKey = () => {
    navigator.clipboard.writeText(licenseKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-dark-800/80 rounded-2xl border border-dark-700 shadow-xl p-8 max-w-lg w-full text-center">
      {state === 'found' ? (
        <>
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Payment confirmed</h1>
          <p className="text-sm text-dark-300 mb-6">
            Your {packName ? <span className="capitalize text-dark-100 font-semibold">{packName}</span> : ''} pack
            {balance !== null ? <> — <span className="text-dark-100 font-semibold">{balance} credits</span></> : ''} is ready.
            Here&apos;s your license key:
          </p>
          <div className="flex items-center gap-2 bg-dark-900 border border-violet-500/40 rounded-xl px-4 py-3 mb-4">
            <KeyRound className="w-4 h-4 text-violet-400 flex-shrink-0" />
            <span className="flex-1 font-mono text-sm sm:text-base text-violet-200 tracking-wider break-all">
              {licenseKey}
            </span>
            <button
              onClick={copyKey}
              className="px-3 py-1.5 rounded-lg bg-dark-700 hover:bg-dark-600 text-xs text-dark-100 flex items-center gap-1.5 transition-all flex-shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3 mb-6 leading-relaxed">
            Save this key now — write it down or keep it in your password manager.
            It&apos;s the only way to spend your credits, and it can&apos;t be shown again.
            We&apos;ve also saved it in this browser, so the app should pick it up automatically.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-500 transition-all"
          >
            Open VideoSuite AI
            <ArrowRight className="w-4 h-4" />
          </Link>
        </>
      ) : state === 'missing' ? (
        <>
          <KeyRound className="w-12 h-12 text-dark-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">No checkout session found</h1>
          <p className="text-sm text-dark-300 mb-6 leading-relaxed">
            This page needs the link from your completed payment. If you just paid,
            use the confirmation link from Stripe, or head back to the app.
          </p>
          <Link
            href="/buy"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-dark-700 text-white font-semibold text-sm border border-dark-600 hover:bg-dark-600 transition-all"
          >
            Back to credit packs
          </Link>
        </>
      ) : (
        <>
          <RefreshCw className="w-12 h-12 text-violet-400 mx-auto mb-4 animate-spin" />
          <h1 className="text-2xl font-bold text-white mb-2">Payment still processing</h1>
          <p className="text-sm text-dark-300 mb-6 leading-relaxed">
            Your payment went through — your license key is being created.
            It usually takes a few seconds. Give it a moment, then check again.
          </p>
          <button
            onClick={() => setAttempt((a) => a + 1)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-500 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Check again
          </button>
        </>
      )}
    </div>
  );
}

export default function BuySuccessPage() {
  return (
    <div className="min-h-screen bg-dark-900 text-slate-100 flex items-center justify-center px-4 py-10">
      <Suspense
        fallback={
          <div className="bg-dark-800/80 rounded-2xl border border-dark-700 shadow-xl p-8 max-w-lg w-full text-center text-sm text-dark-300">
            Loading…
          </div>
        }
      >
        <SuccessInner />
      </Suspense>
    </div>
  );
}
