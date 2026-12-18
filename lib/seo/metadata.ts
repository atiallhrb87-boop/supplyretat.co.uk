import type { Metadata } from 'next';

const BASE_URL = process.env.APP_URL || 'https://ais-dev-36vfb3qfgydkoxnifycere-211561868014.europe-west2.run.app';

interface MetaOptions {
  title: string; // Strictly <= 60 chars
  description: string; // Strictly <= 160 chars
  path?: string;
  image?: string;
  keywords?: string[];
  type?: 'website' | 'article';
  noIndex?: boolean;
}

export function constructMetadata({
  title,
  description,
  path = '',
  image = '/images/hero_retatrutide_laboratory_1797450232237.jpg',
  keywords = [],
  type = 'website',
  noIndex = false,
}: MetaOptions): Metadata {
  // Ensure title fits within Google SERP display budget (< 60 chars)
  const cleanTitle = title.length > 60 ? title.substring(0, 57) + '...' : title;

  // Ensure description fits snippet budget (< 160 chars)
  const cleanDescription = description.length > 160 ? description.substring(0, 157) + '...' : description;

  const canonicalUrl = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const fullImageUrl = image.startsWith('http') ? image : `${BASE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    title: cleanTitle,
    description: cleanDescription,
    keywords: keywords.length > 0 ? keywords.join(', ') : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      title: cleanTitle,
      description: cleanDescription,
      url: canonicalUrl,
      siteName: 'ApexPeptides UK',
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: cleanTitle,
        },
      ],
      locale: 'en_GB',
      type: type,
    },
    twitter: {
      card: 'summary_large_image',
      title: cleanTitle,
      description: cleanDescription,
      images: [fullImageUrl],
      creator: '@ApexPeptidesUK',
    },
  };
}
