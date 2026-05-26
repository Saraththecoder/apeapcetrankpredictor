import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://eapcet-rank-predictor.example.com';
  const routes = [
    '',
    '/rank-predictor',
    '/marks-vs-rank',
    '/ap-eapcet-cutoff',
    '/ap-eapcet-counselling',
    '/ap-eapcet-colleges',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
