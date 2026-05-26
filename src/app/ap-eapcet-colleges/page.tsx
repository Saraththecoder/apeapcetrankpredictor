import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Top AP EAPCET Colleges 2026 – Best Engineering Institutes',
  description: 'Explore the top-ranked engineering colleges accepting AP EAPCET scores. Compare universities and private institutions for B.Tech admissions.',
  alternates: { canonical: '/ap-eapcet-colleges' },
  openGraph: { title: 'Top AP EAPCET Colleges 2026', description: 'Best Engineering Institutes under AP EAPCET.', url: '/ap-eapcet-colleges' },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Top Engineering Colleges Accepting AP EAPCET 2026',
  description: 'Discover the premier universities and private colleges admitting students through AP EAPCET.',
  url: 'https://eapcet-rank-predictor.example.com/ap-eapcet-colleges',
  author: { '@type': 'Organization', name: 'EAPCET Hub' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eapcet-rank-predictor.example.com/' },
    { '@type': 'ListItem', position: 2, name: 'Top Colleges', item: 'https://eapcet-rank-predictor.example.com/ap-eapcet-colleges' },
  ],
};

const topUniversities = [
  { name: 'Andhra University (AU) College of Engineering', location: 'Visakhapatnam', est: 1946 },
  { name: 'JNTUK College of Engineering', location: 'Kakinada', est: 1946 },
  { name: 'Sri Venkateswara University (SVU) College of Engineering', location: 'Tirupati', est: 1959 },
  { name: 'JNTUA College of Engineering', location: 'Anantapur', est: 1946 },
];

const topPrivateColleges = [
  { name: 'GVP College of Engineering', location: 'Visakhapatnam' },
  { name: 'Sree Vidyanikethan Engineering College', location: 'Tirupati' },
  { name: 'VR Siddhartha Engineering College', location: 'Vijayawada' },
  { name: 'SRKR Engineering College', location: 'Bhimavaram' },
  { name: 'G Pulla Reddy Engineering College', location: 'Kurnool' },
  { name: 'Anil Neerukonda Institute of Technology and Sciences', location: 'Visakhapatnam' },
];

export default function CollegesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main>
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 pt-6">
          <ol className="flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500">
            <li><Link href="/" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Home</Link></li>
            <li aria-hidden>/</li>
            <li className="text-zinc-900 dark:text-zinc-100 font-medium">Top Colleges</li>
          </ol>
        </nav>

        <section className="px-4 pt-10 pb-12 text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">
            Top Colleges for <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">AP EAPCET 2026</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400">
            Discover the premier state universities and top-tier private engineering institutions for B.Tech admissions in Andhra Pradesh.
          </p>
        </section>

        <section className="px-4 pb-16 max-w-5xl mx-auto space-y-12">
          
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-3">
              <span className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">🏛️</span>
              Premier State Universities
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {topUniversities.map((c, i) => (
                <div key={i} className="glass-panel p-5 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 hover:border-blue-500/30 transition-colors">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 leading-tight">{c.name}</h3>
                  <div className="mt-3 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> {c.location}</span>
                    <span className="flex items-center gap-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> Est. {c.est}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-3">
              <span className="p-2 rounded-lg bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400">🎓</span>
              Top Private Engineering Colleges
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {topPrivateColleges.map((c, i) => (
                <div key={i} className="glass-panel p-5 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 hover:border-violet-500/30 transition-colors">
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">{c.name}</h3>
                  <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> {c.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="px-4 py-10 text-center">
          <Link href="/ap-eapcet-cutoff" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl px-6 py-3 transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5">
            View College Cutoffs →
          </Link>
        </div>
      </main>
    </>
  );
}
