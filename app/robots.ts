import { MetadataRoute } from 'next';

const BASE_URL = 'https://www.supplyretat.co.uk';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/*',
          '/inbox',
          '/cart/checkout*',
          '/*?*sort=*',
          '/*?*price=*',
          '/*?*filter=*',
          '/*?*p=*',
          '/*?*utm_*',
          '/*?*search=*',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: [
          '/api/*',
          '/inbox',
          '/cart/checkout*',
          '/*?*sort=*',
          '/*?*price=*',
          '/*?*filter=*',
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
