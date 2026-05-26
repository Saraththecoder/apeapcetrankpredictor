import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AP EAPCET Marks vs Rank 2026 – Score to Rank Analysis',
  description: 'Detailed AP EAPCET 2026 marks vs rank table with student density data. See exact combined score brackets, predicted ranks, and rank range bounds for every score level.',
  alternates: { canonical: '/marks-vs-rank' },
  openGraph: { title: 'AP EAPCET Marks vs Rank 2026', description: 'Full score-to-rank analysis with student density data for AP EAPCET 2026.', url: '/marks-vs-rank' },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'AP EAPCET 2026 Marks vs Rank Analysis – Complete Score Distribution',
  description: 'Comprehensive marks vs rank data for AP EAPCET 2026 with student density, rank bounds, and EAPCET score equivalents.',
  url: 'https://eapcet-rank-predictor.example.com/marks-vs-rank',
  author: { '@type': 'Organization', name: 'EAPCET Hub' },
  publisher: { '@type': 'Organization', name: 'EAPCET Hub' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eapcet-rank-predictor.example.com/' },
    { '@type': 'ListItem', position: 2, name: 'Marks vs Rank', item: 'https://eapcet-rank-predictor.example.com/marks-vs-rank' },
  ],
};

const TABLE_DATA = [
  { score: '85.00+',      eapcet: '130+ / 160', rank: '~250',    min: '150',    max: '400',       density: '~15–30 students', tier: 'Elite' },
  { score: '75.00',       eapcet: '110 / 160',  rank: '~3,100',  min: '2,800',  max: '3,500',     density: '~60 students',    tier: 'Top' },
  { score: '65.00',       eapcet: '90 / 160',   rank: '~9,400',  min: '8,900',  max: '10,100',    density: '~180 students',   tier: 'Good' },
  { score: '55.00',       eapcet: '70 / 160',   rank: '~22,800', min: '21,900', max: '23,700',    density: '~540 students',   tier: 'Average' },
  { score: '50.00',       eapcet: '58 / 160',   rank: '~33,500', min: '32,400', max: '34,600',    density: '~910 students',   tier: 'Average' },
  { score: '47.28',       eapcet: '51 / 160',   rank: '~41,574', min: '40,734', max: '42,427',    density: '1,237 students',  tier: 'Below Avg' },
  { score: '45.00',       eapcet: '46 / 160',   rank: '~49,200', min: '48,100', max: '50,400',    density: '~1,350 students', tier: 'Below Avg' },
  { score: '42.00',       eapcet: '42 / 160',   rank: '~61,000', min: '59,500', max: '62,800',    density: '~1,100 students', tier: 'Low' },
  { score: '40.00',       eapcet: '40 / 160',   rank: '~73,500', min: '71,500', max: '75,500',    density: '~850 students',   tier: 'Low' },
  { score: 'Below 40.00', eapcet: '< 40 / 160', rank: '85,000+', min: '85,000', max: '1,40,000+', density: 'Decelerating',    tier: 'Non-qualifying' },
];

const tierColors: Record<string, string> = {
  'Elite':          'bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
  'Top':            'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
  'Good':           'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  'Average':        'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300',
  'Below Avg':      'bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300',
  'Low':            'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300',
  'Non-qualifying': 'bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400',
};

export default function MarksVsRankPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main>
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 pt-6">
          <ol className="flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500">
            <li><Link href="/" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Home</Link></li>
            <li aria-hidden>/</li>
            <li className="text-zinc-900 dark:text-zinc-100 font-medium">Marks vs Rank</li>
          </ol>
        </nav>

        <section className="px-4 pt-10 pb-8 text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">
            AP EAPCET Marks vs{' '}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Rank 2026</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400">
            Complete score distribution analysis with student density, rank bounds, and tier classification based on historical AP EAPCET data.
          </p>
        </section>

        {/* Full Data Table */}
        <section aria-labelledby="table-heading" className="px-4 pb-16 max-w-6xl mx-auto">
          <h2 id="table-heading" className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Complete Score-to-Rank Distribution</h2>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-900/80 text-zinc-500 dark:text-zinc-400 text-xs uppercase tracking-wide sticky top-0">
                <tr>
                  {['Combined Score', 'EAPCET Total', 'Predicted Rank', 'Lower Bound', 'Upper Bound', 'Student Density', 'Tier'].map(h => (
                    <th key={h} className="px-4 py-3.5 text-left font-semibold whitespace-nowrap border-b border-zinc-200 dark:border-zinc-800">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                {TABLE_DATA.map(({ score, eapcet, rank, min, max, density, tier }) => (
                  <tr key={score} className="bg-white dark:bg-zinc-950 hover:bg-blue-50/30 dark:hover:bg-blue-950/10 transition-colors">
                    <td className="px-4 py-3.5 font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">{score}</td>
                    <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-400 whitespace-nowrap">{eapcet}</td>
                    <td className="px-4 py-3.5 font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap">{rank}</td>
                    <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-400 whitespace-nowrap">{min}</td>
                    <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-400 whitespace-nowrap">{max}</td>
                    <td className="px-4 py-3.5 text-zinc-500 dark:text-zinc-400 whitespace-nowrap">{density}</td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${tierColors[tier]}`}>{tier}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">Disclaimer: Values are interpolated from historical EAPCET data. Actual ranks may vary based on candidate volume, exam difficulty, and normalization methods.</p>
        </section>

        {/* Key Insights */}
        <section aria-labelledby="insights-heading" className="px-4 pb-16 bg-zinc-50/50 dark:bg-zinc-900/30 py-14">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 id="insights-heading" className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Key Insights from the Data</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                { title: 'Dense Middle Band (40–55)', body: 'The 40–55 combined score range hosts the highest student density — over 1,000 students per 0.1-point band — making rank jumps extremely steep in this zone.' },
                { title: 'Elite Band (85+)', body: 'Above a combined score of 85, only ~250 students compete. The density drops to 15–30 students per 0.1 points, making the rank landscape very sparse at the top.' },
                { title: 'IPE Marks Are Decisive at Midrange', body: 'At the 45–55 score range, a 10-mark improvement in IPE PCM (contributing ~0.4 combined score points) can shift rank by over 5,000 positions.' },
                { title: 'Below-Cutoff Zone', body: 'Candidates scoring below 40 in EAPCET do not receive a rank under general category rules. SC/ST candidates are exempted and can still participate in counselling.' },
              ].map(({ title, body }) => (
                <div key={title} className="glass-panel rounded-xl p-5 space-y-2">
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">{title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="px-4 py-10 text-center">
          <p className="text-zinc-500 dark:text-zinc-400 mb-4">Ready to check your predicted rank?</p>
          <Link href="/rank-predictor" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl px-6 py-3 transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5">
            Use Rank Predictor →
          </Link>
        </div>
      </main>
    </>
  );
}
