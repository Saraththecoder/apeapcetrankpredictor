import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'AP EAPCET 2026 Rank Predictor – Free Calculator | EAPCET Hub',
  description: 'Instantly predict your AP EAPCET 2026 rank using the official 75:25 method. Enter your EAPCET score and IPE marks to get your expected rank, score breakdown, and admission range.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AP EAPCET 2026 Rank Predictor – Free Calculator',
    description: 'Use the official 75:25 weightage formula to predict your AP EAPCET 2026 rank instantly.',
    url: '/',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How is the AP EAPCET 2026 rank calculated?',
      acceptedAnswer: { '@type': 'Answer', text: '75% weightage is given to AP EAPCET marks (out of 160) and 25% to IPE PCM group marks (out of 600). The combined score out of 100 determines the rank.' },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum qualifying mark for AP EAPCET 2026?',
      acceptedAnswer: { '@type': 'Answer', text: 'General category candidates need a minimum of 40 marks out of 160 (25%). SC/ST candidates are exempted from this criterion.' },
    },
    {
      '@type': 'Question',
      name: 'Which IPE subjects count for the 25% weightage?',
      acceptedAnswer: { '@type': 'Answer', text: 'Only core group subjects — Mathematics, Physics, and Chemistry (theory + practical) — out of a combined 600 marks. Language papers are excluded.' },
    },
    {
      '@type': 'Question',
      name: 'What combined score is needed for a rank under 1000?',
      acceptedAnswer: { '@type': 'Answer', text: 'Historically, a combined score above 80 out of 100 corresponds to a rank in the 101–1000 range.' },
    },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eapcet-rank-predictor.example.com/' }],
};

const stats = [
  { value: '3L+', label: 'Students annually' },
  { value: '75:25', label: 'Official weightage' },
  { value: '160', label: 'EAPCET max marks' },
  { value: 'Free', label: 'Always & forever' },
];

const topicLinks = [
  { title: 'Marks vs Rank Table', desc: 'Full historical score-to-rank data with density analysis.', href: '/marks-vs-rank', icon: '📊' },
  { title: 'Cutoff Analysis 2026', desc: 'Branch-wise and college-wise expected cutoff ranks.', href: '/ap-eapcet-cutoff', icon: '🎯' },
  { title: 'Counselling Guide', desc: 'Step-by-step walkthrough of the AP EAPCET counselling process.', href: '/ap-eapcet-counselling', icon: '🗂️' },
  { title: 'Top EAPCET Colleges', desc: 'Ranked directory of the best colleges accepting EAPCET scores.', href: '/ap-eapcet-colleges', icon: '🏛️' },
];

const faqs = [
  { q: 'How is the AP EAPCET 2026 rank calculated?', a: '75% weightage is given to EAPCET marks (out of 160) and 25% to IPE PCM group marks (out of 600). The combined score out of 100 determines your final rank.' },
  { q: 'Which IPE subjects count for the 25% weightage?', a: 'Only Mathematics, Physics, and Chemistry (theory + practical) marks — out of 600 total — count. Language papers are excluded from the calculation.' },
  { q: 'What is the minimum qualifying score?', a: 'General category candidates need a minimum of 40 out of 160 marks (25%). SC/ST candidates are exempted from this qualifying criterion.' },
  { q: 'What combined score is needed for a rank under 1,000?', a: 'Historically, a combined score above 80 out of 100 corresponds to a rank in the 101–1,000 range, qualifying for top engineering branches in premier institutions.' },
];

import PredictorApp from '@/components/PredictorApp';

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="px-4 pt-16 pb-12 sm:pt-24 sm:pb-16 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 text-blue-700 dark:text-blue-400 text-xs font-semibold tracking-wider uppercase">
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" /></span>
              EAPCET 2026 — Live Predictor
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50 leading-[1.08]">
              Predict Your{' '}
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent">
                AP EAPCET 2026
              </span>{' '}
              Rank Instantly
            </h1>

            <p className="text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Enter your EAPCET score and IPE marks. Get your expected rank, score breakdown, and admission range — powered by the official <strong className="text-zinc-700 dark:text-zinc-300">75:25 weightage formula</strong>.
            </p>

            {/* Stats strip */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 pt-2">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <span className="block text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">{value}</span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Predictor Tool ────────────────────────────────────────────── */}
        <section aria-labelledby="predictor-heading" className="px-4 pb-20">
          <h2 id="predictor-heading" className="sr-only">Rank Predictor Calculator</h2>
          <Suspense fallback={<div className="w-full max-w-2xl mx-auto h-64 rounded-2xl bg-zinc-100 dark:bg-zinc-900 animate-pulse" />}>
            <PredictorApp />
          </Suspense>
        </section>

        {/* ── Topic Cluster Links ───────────────────────────────────────── */}
        <section aria-labelledby="resources-heading" className="px-4 pb-20 max-w-7xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <h2 id="resources-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Everything You Need for EAPCET 2026
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">Deep-dive resources to help you plan your admission strategy.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topicLinks.map(({ title, desc, href, icon }) => (
              <Link key={href} href={href}
                className="group glass-panel rounded-xl p-5 space-y-2 hover:ring-1 hover:ring-blue-500/40 hover:-translate-y-1 transition-all duration-200">
                <div className="text-2xl">{icon}</div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{desc}</p>
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:underline">Explore →</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── How It Works ─────────────────────────────────────────────── */}
        <section aria-labelledby="how-heading" className="px-4 pb-20 bg-zinc-50/50 dark:bg-zinc-900/30 py-16">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <h2 id="how-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">How the 75:25 System Works</h2>
              <p className="text-zinc-500 dark:text-zinc-400">The official APSCHE formula for computing your combined rank score.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {[
                { step: '01', title: 'EAPCET Score (75%)', body: 'Your raw score out of 160 is normalized: (Score ÷ 160) × 75 = EAPCET Weightage (max 75 pts).' },
                { step: '02', title: 'IPE Marks (25%)',    body: 'PCM group marks (Maths + Physics + Chemistry, theory & practical) out of 600: (Marks ÷ 600) × 25 = IPE Weightage (max 25 pts).' },
                { step: '03', title: 'Combined Score',     body: 'Both weightages are added: EAPCET Weightage + IPE Weightage = Combined Score (max 100). This score determines your rank.' },
              ].map(({ step, title, body }) => (
                <div key={step} className="glass-panel rounded-xl p-6 space-y-3">
                  <div className="text-5xl font-black text-blue-500/20 dark:text-blue-400/20 leading-none">{step}</div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Marks vs Rank Preview Table ────────────────────────────── */}
        <section aria-labelledby="table-heading" className="px-4 py-16 max-w-5xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <h2 id="table-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">AP EAPCET Marks vs Rank 2026</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Historical rank distribution data for key combined score benchmarks.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 text-xs uppercase tracking-wide">
                <tr>
                  {['Combined Score', 'EAPCET Total', 'Predicted Rank', 'Rank Range', 'Student Density'].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                {[
                  ['85.00+',       '130+ / 160', '~250',    '150 – 400',          '~15–30 students'],
                  ['75.00',        '110 / 160',  '~3,100',  '2,800 – 3,500',      '~60 students'],
                  ['65.00',        '90 / 160',   '~9,400',  '8,900 – 10,100',     '~180 students'],
                  ['55.00',        '70 / 160',   '~22,800', '21,900 – 23,700',    '~540 students'],
                  ['50.00',        '58 / 160',   '~33,500', '32,400 – 34,600',    '~910 students'],
                  ['47.28',        '51 / 160',   '~41,574', '40,734 – 42,427',    '1,237 students'],
                  ['45.00',        '46 / 160',   '~49,200', '48,100 – 50,400',    '~1,350 students'],
                  ['42.00',        '42 / 160',   '~61,000', '59,500 – 62,800',    '~1,100 students'],
                  ['40.00',        '40 / 160',   '~73,500', '71,500 – 75,500',    '~850 students'],
                  ['Below 40.00',  '< 40 / 160', '85,000+', '85,000 – 1,40,000+', 'Decelerating'],
                ].map((row, i) => (
                  <tr key={i} className="bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors">
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 whitespace-nowrap ${j === 0 ? 'font-semibold text-zinc-900 dark:text-zinc-100' : 'text-zinc-600 dark:text-zinc-400'}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500 text-center">Approximate values based on historical data. Actual ranks depend on total applicants and paper difficulty.</p>
          <div className="mt-6 text-center">
            <Link href="/marks-vs-rank" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              View Full Marks vs Rank Analysis →
            </Link>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section aria-labelledby="faq-heading" className="px-4 py-16 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-3">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group glass-panel rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between px-5 py-4 font-semibold text-zinc-900 dark:text-zinc-100 cursor-pointer select-none list-none">
                    {q}
                    <svg className="w-4 h-4 text-zinc-400 group-open:rotate-180 transition-transform shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <p className="px-5 pb-4 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
