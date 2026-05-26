import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AP EAPCET Counselling Process 2026 – Step-by-Step Guide',
  description: 'Complete guide to the AP EAPCET 2026 counselling process including certificate verification, web options entry, and seat allotment.',
  alternates: { canonical: '/ap-eapcet-counselling' },
  openGraph: { title: 'AP EAPCET Counselling Guide 2026', description: 'Step-by-step walkthrough of the AP EAPCET counselling process.', url: '/ap-eapcet-counselling' },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'AP EAPCET 2026 Counselling Process',
  description: 'Complete step-by-step guide to AP EAPCET 2026 counselling, from fee payment to college reporting.',
  url: 'https://eapcet-rank-predictor.example.com/ap-eapcet-counselling',
  author: { '@type': 'Organization', name: 'EAPCET Hub' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eapcet-rank-predictor.example.com/' },
    { '@type': 'ListItem', position: 2, name: 'Counselling Guide', item: 'https://eapcet-rank-predictor.example.com/ap-eapcet-counselling' },
  ],
};

const steps = [
  { step: 1, title: 'Processing Fee Payment', desc: 'Pay the online counselling processing fee (approx ₹1200 for OC/BC, ₹600 for SC/ST) to register for the counselling process.' },
  { step: 2, title: 'Certificate Verification', desc: 'Attend online or offline certificate verification (HLCs) to verify your income, caste, EWS, and academic certificates.' },
  { step: 3, title: 'Option Entry (Web Options)', desc: 'Login to the portal to exercise your college and branch preferences. You can enter as many options as possible to maximize your chances.' },
  { step: 4, title: 'Seat Allotment', desc: 'Seats are allotted based on your rank, category, local area, and the web options you submitted.' },
  { step: 5, title: 'Self-Reporting & College Reporting', desc: 'Download your allotment order, pay any required tuition fee online, and report to the allotted college before the deadline.' },
];

export default function CounsellingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main>
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 pt-6">
          <ol className="flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500">
            <li><Link href="/" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">Home</Link></li>
            <li aria-hidden>/</li>
            <li className="text-zinc-900 dark:text-zinc-100 font-medium">Counselling Guide</li>
          </ol>
        </nav>

        <section className="px-4 pt-10 pb-8 text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">
            AP EAPCET 2026 <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Counselling Guide</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400">
            Navigate the admissions process with confidence. A complete walkthrough of from fee payment to joining your dream college.
          </p>
        </section>

        <section className="px-4 pb-20 max-w-3xl mx-auto">
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 dark:before:via-zinc-800 before:to-transparent">
            {steps.map((s, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-zinc-950 bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10">
                  {s.step}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-5 rounded-xl">
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1">{s.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <div className="px-4 py-10 text-center">
          <Link href="/rank-predictor" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl px-6 py-3 transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5">
            Predict Your Rank First →
          </Link>
        </div>
      </main>
    </>
  );
}
