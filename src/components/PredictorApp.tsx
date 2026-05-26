'use client';

import React, { useState, useEffect, useRef } from 'react';

// ─── Rank Prediction Engine ──────────────────────────────────────────────────
const RANK_TABLE = [
  { score: 100.0, rank: 1,      min: 1,      max: 10     },
  { score: 85.0,  rank: 250,    min: 150,    max: 400    },
  { score: 75.0,  rank: 3100,   min: 2800,   max: 3500   },
  { score: 65.0,  rank: 9400,   min: 8900,   max: 10100  },
  { score: 55.0,  rank: 22800,  min: 21900,  max: 23700  },
  { score: 50.0,  rank: 33500,  min: 32400,  max: 34600  },
  { score: 47.28, rank: 41574,  min: 40734,  max: 42427  },
  { score: 45.0,  rank: 49200,  min: 48100,  max: 50400  },
  { score: 42.0,  rank: 61000,  min: 59500,  max: 62800  },
  { score: 40.0,  rank: 73500,  min: 71500,  max: 75500  },
  { score: 0.0,   rank: 160000, min: 140000, max: 220000 },
];

function lerp(val: number, x0: number, x1: number, y0: number, y1: number) {
  if (x0 === x1) return y0;
  return Math.round(y0 + ((val - x0) * (y1 - y0)) / (x1 - x0));
}

function getPrediction(score: number) {
  let p1 = RANK_TABLE[0];
  let p2 = RANK_TABLE[RANK_TABLE.length - 1];
  for (let i = 0; i < RANK_TABLE.length - 1; i++) {
    if (score <= RANK_TABLE[i].score && score >= RANK_TABLE[i + 1].score) {
      p1 = RANK_TABLE[i];
      p2 = RANK_TABLE[i + 1];
      break;
    }
  }
  return {
    rank:     Math.max(1, lerp(score, p2.score, p1.score, p2.rank,  p1.rank)),
    minBound: Math.max(1, lerp(score, p2.score, p1.score, p2.min,   p1.min)),
    maxBound: Math.max(1, lerp(score, p2.score, p1.score, p2.max,   p1.max)),
  };
}

// ─── Validation ──────────────────────────────────────────────────────────────
function validateEapcet(v: string): string | null {
  if (!v.trim()) return 'Please enter your EAPCET score.';
  const n = parseFloat(v);
  if (isNaN(n)) return 'Must be a valid number.';
  if (n < 0 || n > 160) return 'Score must be between 0 and 160.';
  return null;
}
function validateIpe(v: string): string | null {
  if (!v.trim()) return 'Please enter your IPE marks.';
  const n = parseFloat(v);
  if (isNaN(n) || !Number.isInteger(n)) return 'Must be a whole number.';
  if (n < 0 || n > 600) return 'Marks must be between 0 and 600.';
  return null;
}

// ─── Animated number hook ─────────────────────────────────────────────────────
function useCountUp(target: number, running: boolean, duration = 1500) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number>(0);
  useEffect(() => {
    if (!running) { setDisplay(0); return; }
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setDisplay(Math.floor(ease * target));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
      else setDisplay(target);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, running, duration]);
  return display;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function PredictorApp() {
  const [eapcetScore, setEapcetScore] = useState('');
  const [ipeMarks,    setIpeMarks]    = useState('');
  const [eapcetErr,   setEapcetErr]   = useState<string | null>(null);
  const [ipeErr,      setIpeErr]      = useState<string | null>(null);
  const [loading,     setLoading]     = useState(false);
  const [result,      setResult]      = useState<{
    rank: number; minBound: number; maxBound: number;
    eapcetW: number; ipeW: number; combined: number;
    belowCutoff: boolean;
  } | null>(null);

  const eapcetRef = useRef<HTMLInputElement>(null);
  const ipeRef    = useRef<HTMLInputElement>(null);
  const resultsRef= useRef<HTMLDivElement>(null);

  // Timer refs for error fade-out
  const eapcetTimer = useRef<NodeJS.Timeout | null>(null);
  const ipeTimer    = useRef<NodeJS.Timeout | null>(null);
  const [eapcetErrText, setEapcetErrText] = useState('');
  const [ipeErrText,    setIpeErrText]    = useState('');

  const setError = (
    err: string | null,
    setErr: (e: string | null) => void,
    setErrText: (t: string) => void,
    timerRef: React.MutableRefObject<NodeJS.Timeout | null>
  ) => {
    setErr(err);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (err) { setErrText(err); }
    else {
      timerRef.current = setTimeout(() => setErrText(''), 200);
    }
  };

  useEffect(() => () => {
    if (eapcetTimer.current) clearTimeout(eapcetTimer.current);
    if (ipeTimer.current)    clearTimeout(ipeTimer.current);
  }, []);

  // Count-up displays
  const rankDisplay    = useCountUp(result?.rank ?? 0,     !!result);
  const minDisplay     = useCountUp(result?.minBound ?? 0, !!result);
  const maxDisplay     = useCountUp(result?.maxBound ?? 0, !!result);
  const combinedDisplay= useCountUp(
    result ? Math.round(result.combined * 100) : 0, !!result
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errE = validateEapcet(eapcetScore);
    const errI = validateIpe(ipeMarks);
    setError(errE, setEapcetErr, setEapcetErrText, eapcetTimer);
    setError(errI, setIpeErr,    setIpeErrText,    ipeTimer);
    if (errE || errI) { (errE ? eapcetRef : ipeRef).current?.focus(); return; }

    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const eN = parseFloat(eapcetScore);
      const iN = parseInt(ipeMarks, 10);
      const eW = (eN / 160) * 75;
      const iW = (iN / 600) * 25;
      const cs = eW + iW;
      const { rank, minBound, maxBound } = getPrediction(cs);
      setResult({ rank, minBound, maxBound, eapcetW: eW, ipeW: iW, combined: cs, belowCutoff: eN < 40 });
      setLoading(false);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }, 800);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Form Card */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-xl shadow-zinc-900/5">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">

          {/* EAPCET Score */}
          <div className="space-y-1.5">
            <label htmlFor="eapcetScore" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              AP EAPCET Entrance Score
            </label>
            <div className="relative">
              <input
                ref={eapcetRef}
                id="eapcetScore"
                type="number" min="0" max="160" step="0.01"
                placeholder="e.g. 120.5"
                value={eapcetScore}
                onChange={(e) => {
                  setEapcetScore(e.target.value);
                  setError(validateEapcet(e.target.value), setEapcetErr, setEapcetErrText, eapcetTimer);
                }}
                aria-describedby="eapcetHelper eapcetError"
                aria-invalid={eapcetErr ? 'true' : undefined}
                className={`w-full bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-xl border px-4 py-3 pr-16 text-base font-medium outline-none transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600
                  ${eapcetErr
                    ? 'border-red-400 dark:border-red-500 focus:ring-2 focus:ring-red-400/30'
                    : 'border-zinc-200 dark:border-zinc-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-400 dark:text-zinc-500 font-medium pointer-events-none">/ 160</span>
            </div>
            <p id="eapcetHelper" className="text-xs text-zinc-500 dark:text-zinc-500">Your marks in the AP EAPCET 2026 entrance exam.</p>
            <p id="eapcetError" role="alert"
               className={`text-xs text-red-500 transition-opacity duration-200 ${eapcetErr ? 'opacity-100' : 'opacity-0'}`}>
              {eapcetErrText || '\u00A0'}
            </p>
          </div>

          {/* IPE Marks */}
          <div className="space-y-1.5">
            <label htmlFor="ipeMarks" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              IPE PCM Group Marks
            </label>
            <div className="relative">
              <input
                ref={ipeRef}
                id="ipeMarks"
                type="number" min="0" max="600" step="1"
                placeholder="e.g. 560"
                value={ipeMarks}
                onChange={(e) => {
                  setIpeMarks(e.target.value);
                  setError(validateIpe(e.target.value), setIpeErr, setIpeErrText, ipeTimer);
                }}
                aria-describedby="ipeHelper ipeError"
                aria-invalid={ipeErr ? 'true' : undefined}
                className={`w-full bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-xl border px-4 py-3 pr-16 text-base font-medium outline-none transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600
                  ${ipeErr
                    ? 'border-red-400 dark:border-red-500 focus:ring-2 focus:ring-red-400/30'
                    : 'border-zinc-200 dark:border-zinc-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-400 dark:text-zinc-500 font-medium pointer-events-none">/ 600</span>
            </div>
            <p id="ipeHelper" className="text-xs text-zinc-500 dark:text-zinc-500">Maths, Physics, Chemistry theory & practical. Exclude languages.</p>
            <p id="ipeError" role="alert"
               className={`text-xs text-red-500 transition-opacity duration-200 ${ipeErr ? 'opacity-100' : 'opacity-0'}`}>
              {ipeErrText || '\u00A0'}
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-xl px-6 py-3.5 transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Calculating…
              </>
            ) : 'Predict My Rank →'}
          </button>
        </form>
      </div>

      {/* Results */}
      {result && (
        <div ref={resultsRef} className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ scrollMarginTop: '100px' }}>

          {/* Below cutoff warning */}
          {result.belowCutoff && (
            <div role="alert" className="flex gap-3 items-start p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-sm">
              <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
              <p><strong>Below Qualifying Cutoff:</strong> General category minimum is 40 marks. SC/ST candidates are exempted from this criterion.</p>
            </div>
          )}

          {/* Main rank card */}
          <div className="relative overflow-hidden glass-panel rounded-2xl p-6 sm:p-8 text-center shadow-xl shadow-zinc-900/5">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-violet-500 to-indigo-500 rounded-t-2xl" />
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">Estimated Rank</p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-3xl font-bold text-blue-500 opacity-70">#</span>
              <span className="text-6xl sm:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50 tabular-nums">
                {rankDisplay.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Expected Range:{' '}
              <span className="text-zinc-700 dark:text-zinc-300 font-semibold">
                {minDisplay.toLocaleString('en-IN')} – {maxDisplay.toLocaleString('en-IN')}
              </span>
            </p>
            <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500 max-w-md mx-auto">
              Prediction based on interpolated historical data. Actual rank may vary with candidate volume and normalisation.
            </p>
          </div>

          {/* Breakdown grid */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'EAPCET Weightage', value: result.eapcetW.toFixed(2), sub: 'out of 75' },
              { label: 'IPE Weightage',    value: result.ipeW.toFixed(2),    sub: 'out of 25' },
              { label: 'Combined Score',   value: (combinedDisplay / 100).toFixed(2), sub: 'out of 100', highlight: true },
            ].map(({ label, value, sub, highlight }) => (
              <div key={label}
                className={`glass-panel rounded-xl p-4 text-center space-y-1 ${highlight ? 'ring-1 ring-blue-500/30 bg-blue-50/50 dark:bg-blue-950/20' : ''}`}>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium leading-tight">{label}</p>
                <p className={`text-xl font-bold tabular-nums ${highlight ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-900 dark:text-zinc-100'}`}>{value}</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
