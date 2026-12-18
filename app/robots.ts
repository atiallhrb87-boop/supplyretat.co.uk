import { MetadataRoute } from 'next';

const BASE_URL = process.env.APP_URL || 'https://ais-dev-36vfb3qfgydkoxnifycere-211561868014.europe-west2.run.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/*',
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
