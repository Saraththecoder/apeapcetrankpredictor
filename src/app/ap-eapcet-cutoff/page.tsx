import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AP EAPCET Cutoff 2026 – Expected Closing Ranks',
  description: 'Check category-wise and branch-wise expected AP EAPCET cutoff ranks for top engineering colleges. Analyze previous year closing ranks to plan your admission.',
  alternates: { canonical: '/ap-eapcet-cutoff' },
  openGraph: { title: 'AP EAPCET Cutoff 2026 Analysis', description: 'Expected closing ranks for top colleges and branches in AP EAPCET 2026.', url: '/ap-eapcet-cutoff' },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'AP EAPCET 2026 Expected Cutoff Ranks',
  description: 'Category-wise and branch-wise expected AP EAPCET cutoff ranks for top engineering colleges.',
  url: 'https://eapcet-rank-predictor.example.com/ap-eapcet-cutoff',
  author: { '@type': 'Organization', name: 'EAPCET Hub' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eapcet-rank-predictor.example.com/' },
    { '@type': 'ListItem', position: 2, name: 'Cutoff Analysis', item: 'https://eapcet-rank-predictor.example.com/ap-eapcet-cutoff' },
  ],
};

const cutoffData = [
  { branch: 'Computer Science (CSE)', topTier: '< 2,500', midTier: '2,500 - 15,000', lowerTier: '15,000 - 45,000' },
  { branch: 'Information Technology (IT)', topTier: '< 4,000', midTier: '4,000 - 20,000', lowerTier: '20,000 - 55,000' },
  { branch: 'Electronics (ECE)', topTier: '< 5,500', midTier: '5,500 - 25,000', lowerTier: '25,000 - 65,000' },
  { branch: 'Electrical (EEE)', topTier: '< 8,000', midTier: '8,000 - 35,000', lowerTier: '35,000 - 80,000' },
  { branch: 'Mechanical (MEC)', topTier: '< 12,000', midTier: '12,000 - 45,000', lowerTier: '45,000 - 1,00,000+' },
  { branch: 'Civil (CIV)', topTier: '< 15,000', midTier: '15,000 - 55,000', lowerTier: '55,000 - 1,20,000+' },
];

export default function CutoffPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main>
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 pt-6">
          <ol className="flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500">
            <li><Link href="/" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Home</Link></li>
            <li aria-hidden>/</li>
            <li className="text-zinc-900 dark:text-zinc-100 font-medium">Cutoff Analysis</li>
          </ol>
        </nav>

        <section className="px-4 pt-10 pb-8 text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">
            AP EAPCET 2026 <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Expected Cutoffs</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400">
            Analyze the expected closing ranks for major engineering branches across different tiers of colleges in Andhra Pradesh.
          </p>
        </section>

        <section className="px-4 pb-16 max-w-5xl mx-auto">
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-900/80 text-zinc-500 dark:text-zinc-400 text-xs uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3.5 text-left font-semibold whitespace-nowrap border-b border-zinc-200 dark:border-zinc-800">Branch</th>
                  <th className="px-4 py-3.5 text-left font-semibold whitespace-nowrap border-b border-zinc-200 dark:border-zinc-800">Top Tier Colleges (AU/SVU/JNTU)</th>
                  <th className="px-4 py-3.5 text-left font-semibold whitespace-nowrap border-b border-zinc-200 dark:border-zinc-800">Mid Tier Colleges</th>
                  <th className="px-4 py-3.5 text-left font-semibold whitespace-nowrap border-b border-zinc-200 dark:border-zinc-800">Lower Tier Colleges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                {cutoffData.map(({ branch, topTier, midTier, lowerTier }, i) => (
                  <tr key={i} className="bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors">
                    <td className="px-4 py-3.5 font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">{branch}</td>
                    <td className="px-4 py-3.5 text-blue-600 dark:text-blue-400 font-medium whitespace-nowrap">{topTier}</td>
                    <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-400 whitespace-nowrap">{midTier}</td>
                    <td className="px-4 py-3.5 text-zinc-500 dark:text-zinc-500 whitespace-nowrap">{lowerTier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-zinc-500 text-center">Note: Cutoffs are indicative for General Category (OC - Boys). Ranks for reserved categories (BC, SC, ST, EWS) and Girls quota will be generally lower (higher numerical value).</p>
        </section>
        
        <div className="px-4 py-10 text-center">
          <Link href="/rank-predictor" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl px-6 py-3 transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5">
            Predict Your Rank Now →
          </Link>
        </div>
      </main>
    </>
  );
}
