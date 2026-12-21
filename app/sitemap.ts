import { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/data/products';
import { CATEGORIES } from '@/lib/data/categories';
import { ARTICLES } from '@/lib/data/articles';

const BASE_URL = 'https://www.supplyretat.co.uk';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString().split('T')[0];

  // 1. Core High-Priority Navigation Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/shop`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.98,
    },
    {
      url: `${BASE_URL}/dosage`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/lab-reports`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.90,
    },
    {
      url: `${BASE_URL}/video-reviews`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.90,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.88,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/calculator`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
  ];

  // 2. High-Intent Commercial Category Hubs
  const categoryRoutes: MetadataRoute.Sitemap = Object.values(CATEGORIES).map(cat => ({
    url: `${BASE_URL}/categories/${cat.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // 3. High-Conversion Transactional Product Detail Pages (PDPs)
  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map(prod => ({
    url: `${BASE_URL}/products/${prod.slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    // Retatrutide and pen transactional pages receive top priority
    priority: (prod.slug.includes('reta') || prod.slug.includes('alluvi') || prod.slug.includes('vls')) ? 0.95 : 0.85,
  }));

  // 4. Informational Research Silo Articles (Internal Linking Hubs)
  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map(art => ({
    url: `${BASE_URL}/research/${art.slug}`,
    lastModified: art.publishedDate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const allRoutes = [...staticRoutes, ...categoryRoutes, ...productRoutes, ...articleRoutes];
  const dedupedRoutes = Array.from(
    new Map(allRoutes.map((entry) => [entry.url, entry])).values()
  );

  return dedupedRoutes;
}
