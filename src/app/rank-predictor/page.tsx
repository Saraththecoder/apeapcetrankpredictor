import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import PredictorApp from '@/components/PredictorApp';

export const metadata: Metadata = {
  title: 'AP EAPCET 2026 Rank Predictor Tool – Calculate Your Expected Rank',
  description: 'Use our free AP EAPCET 2026 rank calculator. Enter your entrance score and IPE PCM marks to instantly compute your combined score and predicted rank using the 75:25 method.',
  alternates: { canonical: '/rank-predictor' },
  openGraph: { title: 'AP EAPCET 2026 Rank Predictor Tool', description: 'Enter your EAPCET score & IPE marks to get your predicted rank using official 75:25 formula.', url: '/rank-predictor' },
};

const toolSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalApplication',
  name: 'AP EAPCET 2026 Rank Predictor',
  url: 'https://eapcet-rank-predictor.example.com/rank-predictor',
  applicationCategory: 'EducationalApplication',
  educationalAlignment: { '@type': 'AlignmentObject', educationalFramework: 'APSCHE', targetName: 'AP EAPCET 2026 Admissions' },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eapcet-rank-predictor.example.com/' },
    { '@type': 'ListItem', position: 2, name: 'Rank Predictor', item: 'https://eapcet-rank-predictor.example.com/rank-predictor' },
  ],
};

export default function RankPredictorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 pt-6">
          <ol className="flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500">
            <li><Link href="/" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Home</Link></li>
            <li aria-hidden>/</li>
            <li className="text-zinc-900 dark:text-zinc-100 font-medium">Rank Predictor</li>
          </ol>
        </nav>

        <section className="px-4 pt-10 pb-8 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 text-blue-700 dark:text-blue-400 text-xs font-semibold tracking-wider uppercase">
            Free Tool · No Login Required
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">
            AP EAPCET 2026 <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Rank Predictor</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Enter your EAPCET entrance score and IPE PCM group marks to instantly calculate your combined score and predicted rank.
          </p>
        </section>

        <section aria-labelledby="calculator-heading" className="px-4 pb-16">
          <h2 id="calculator-heading" className="sr-only">Rank Calculator</h2>
          <Suspense fallback={<div className="w-full max-w-2xl mx-auto h-64 rounded-2xl bg-zinc-100 dark:bg-zinc-900 animate-pulse" />}>
            <PredictorApp />
          </Suspense>
        </section>

        {/* Methodology */}
        <section aria-labelledby="method-heading" className="px-4 pb-20 max-w-4xl mx-auto">
          <h2 id="method-heading" className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6">How Our Rank Predictor Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Step 1 – EAPCET Weightage (75%)', body: 'Your EAPCET raw score is divided by 160 and multiplied by 75. Example: 120 marks → (120 ÷ 160) × 75 = 56.25 points.' },
              { title: 'Step 2 – IPE Weightage (25%)', body: 'Your PCM group total (max 600) is divided by 600 and multiplied by 25. Example: 570 marks → (570 ÷ 600) × 25 = 23.75 points.' },
              { title: 'Step 3 – Combined Score', body: 'The two weightages are summed: 56.25 + 23.75 = 80.00 out of 100. This combined score determines your merit rank.' },
              { title: 'Step 4 – Rank Interpolation', body: 'We use historical rank-to-score data with linear interpolation across 10 key score brackets to generate an accurate rank estimate with upper/lower bounds.' },
            ].map(({ title, body }) => (
              <div key={title} className="glass-panel rounded-xl p-5 space-y-2">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">{title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/marks-vs-rank" className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              View full marks vs rank data table →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
