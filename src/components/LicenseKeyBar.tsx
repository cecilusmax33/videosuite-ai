'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { KeyRound, Coins, X } from 'lucide-react';

const STORAGE_KEY = 'vs_license_key';
export const BALANCE_EVENT = 'vs-balance-changed';

export function getStoredLicenseKey(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

/** Headers to attach to AI route calls so the server can spend a credit. */
export function licenseKeyHeaders(): Record<string, string> {
  const key = getStoredLicenseKey();
  return key ? { 'x-license-key': key } : {};
}

export function isCreditsRequired(data: any): boolean {
  return Boolean(data && data.error === 'credits_required');
}

/** Tell any mounted LicenseKeyBar to re-fetch the balance. */
export function notifyBalanceChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(BALANCE_EVENT));
  }
}

type BarStatus = 'idle' | 'free' | 'ok' | 'invalid' | 'loading';

export function LicenseKeyBar() {
  const [savedKey, setSavedKey] = useState('');
  const [input, setInput] = useState('');
  const [balance, setBalance] = useState<number | null>(null);
  const [status, setStatus] = useState<BarStatus>('idle');

  const refresh = useCallback(async (key: string) => {
    if (!key) {
      setBalance(null);
      setStatus('idle');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/credits/balance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key }),
      });
      const data = await res.json();
      if (data.success) {
        setBalance(data.balance);
        setStatus('ok');
      } else if (data.error === 'credits_not_configured') {
        // Server-side credits aren't switched on yet — AI is free, the key
        // is saved locally and will work as soon as packs launch.
        setBalance(null);
        setStatus('free');
      } else {
        setBalance(null);
        setStatus('invalid');
      }
    } catch {
      setBalance(null);
      setStatus('idle');
    }
  }, []);

  useEffect(() => {
    const key = getStoredLicenseKey();
    setSavedKey(key);
    refresh(key);
    const onChange = () => refresh(getStoredLicenseKey());
    window.addEventListener(BALANCE_EVENT, onChange);
    return () => window.removeEventListener(BALANCE_EVENT, onChange);
  }, [refresh]);

  const handleSave = () => {
    const key = input.trim().toUpperCase();
    if (!key) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, key);
    } catch {
      // storage unavailable — key still applies to this component's state
    }
    setSavedKey(key);
    setInput('');
    refresh(key);
  };

  const handleClear = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedKey('');
    setBalance(null);
    setStatus('idle');
  };

  return (
    <div className="bg-dark-800/80 rounded-2xl border border-dark-700 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="flex items-center space-x-2 text-dark-200">
        <KeyRound className="w-4 h-4 text-violet-400 flex-shrink-0" />
        <span className="text-xs font-semibold whitespace-nowrap">AI License Key</span>
      </div>

      {savedKey ? (
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <span className="text-xs font-mono text-dark-300 bg-dark-700 border border-dark-600 rounded-lg px-2.5 py-1.5">
            {savedKey.slice(0, 7)}••••••
          </span>
          {status === 'ok' && balance !== null && (
            <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5" />
              {balance} credits left
            </span>
          )}
          {status === 'free' && (
            <span className="text-xs text-dark-300">AI is free right now — this key activates when credit packs launch.</span>
          )}
          {status === 'invalid' && (
            <span className="text-xs text-rose-400">That key wasn&apos;t recognized. Check it and try again.</span>
          )}
          {status === 'loading' && (
            <span className="text-xs text-dark-400">Checking balance…</span>
          )}
          <button
            onClick={handleClear}
            className="text-xs text-dark-300 hover:text-white flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-dark-700 transition-all"
          >
            <X className="w-3.5 h-3.5" />
            Remove
          </button>
          <a href="/buy" className="text-xs font-semibold text-violet-400 hover:text-violet-300 ml-auto">
            Get more credits
          </a>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="VS-XXXXXX-XXXXXX-XXXXXX"
            className="flex-1 min-w-[200px] bg-dark-700 border border-dark-600 rounded-lg px-3 py-1.5 text-xs font-mono text-white placeholder-dark-400 focus:outline-none focus:border-violet-500"
          />
          <button
            onClick={handleSave}
            disabled={!input.trim()}
            className="px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:bg-violet-500 transition-all disabled:opacity-50"
          >
            Save key
          </button>
          <a href="/buy" className="text-xs font-semibold text-violet-400 hover:text-violet-300 ml-auto">
            Get credits
          </a>
        </div>
      )}
    </div>
  );
}

/** Friendly out-of-credits banner shown when an AI call returns 402. */
export function OutOfCreditsBanner() {
  return (
    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3 flex flex-wrap items-center gap-2">
      <Coins className="w-4 h-4 text-amber-400" />
      <span className="text-xs text-amber-200">
        You&apos;re out of AI credits. Each AI action costs 1 credit.
      </span>
      <a href="/buy" className="text-xs font-bold text-amber-300 underline hover:text-amber-200 ml-auto">
        Buy a credit pack
      </a>
    </div>
  );
}
