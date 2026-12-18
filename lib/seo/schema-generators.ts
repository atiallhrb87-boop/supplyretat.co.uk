import { Product, ResearchArticle } from '@/lib/types';

const SITE_URL = process.env.APP_URL || 'https://ais-dev-36vfb3qfgydkoxnifycere-211561868014.europe-west2.run.app';

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE_URL}/#organization`,
    name: 'ApexPeptides UK - Scientific Laboratory Distribution',
    legalName: 'Apex Scientific Peptides UK Ltd',
    url: SITE_URL,
    logo: `${SITE_URL}/images/hero_retatrutide_laboratory_1797450232237.jpg`,
    description: 'Premier UK distributor of certified 99%+ high-purity research peptides, Retatrutide multi-dose pen systems, and laboratory analytical reagents.',
    telephone: '+44-7480-278486',
    email: 'support@supplyretat.co.uk',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14 Cambridge Science Park, Milton Road',
      addressLocality: 'Cambridge',
      postalCode: 'CB4 0FW',
      addressCountry: 'GB'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 52.235,
      longitude: 0.147
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00'
      }
    ],
    priceRange: '££',
    areaServed: [
      {
        '@type': 'Country',
        name: 'United Kingdom'
      },
      {
        '@type': 'Country',
        name: 'European Union'
      }
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'UKAS Laboratory Accreditation Standard ISO/IEC 17025'
      }
    ]
  };
}

export function generateProductSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}/products/${product.slug}/#product`,
    name: product.name,
    image: product.image.startsWith('http') ? product.image : `${SITE_URL}${product.image}`,
    description: product.shortDescription,
    sku: product.batchId,
    mpn: product.casNumber,
    brand: {
      '@type': 'Brand',
      name: 'ApexPeptides UK'
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: 'GBP',
      price: product.priceGBP.toFixed(2),
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'ApexPeptides UK'
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0.00',
          currency: 'GBP'
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 1,
            unitCode: 'd'
          }
        }
      }
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating.toString(),
      reviewCount: product.reviewCount.toString(),
      bestRating: '5',
      worstRating: '1'
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Chemical Purity (HPLC)',
        value: `${product.purityPercent}%`
      },
      {
        '@type': 'PropertyValue',
        name: 'CAS Number',
        value: product.casNumber
      },
      {
        '@type': 'PropertyValue',
        name: 'Molecular Formula',
        value: product.molecularFormula
      },
      {
        '@type': 'PropertyValue',
        name: 'Molecular Weight',
        value: product.molecularWeight
      },
      {
        '@type': 'PropertyValue',
        name: 'Endotoxin Level',
        value: product.hplcReport.endotoxinEuMg
      }
    ]
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`
    }))
  };
}

export function generateArticleSchema(article: ResearchArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${SITE_URL}/research/${article.slug}/#article`,
    headline: article.title,
    description: article.metaDescription,
    image: `${SITE_URL}/images/hero_retatrutide_laboratory_1797450232237.jpg`,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    author: {
      '@type': 'Person',
      name: article.author.name,
      jobTitle: article.author.role,
      description: article.author.credentials
    },
    publisher: {
      '@type': 'Organization',
      name: 'ApexPeptides UK',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/hero_retatrutide_laboratory_1797450232237.jpg`
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/research/${article.slug}`
    }
  };
}

export function generateVideoReviewSchema(reviews: { id: string; title: string; author: string; location: string; thumbnail: string; videoUrl: string; keyFinding: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Verified Laboratory Video Protocols and Researcher Reviews',
    itemListElement: reviews.slice(0, 12).map((review, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'VideoObject',
        name: review.title,
        description: `${review.title} - ${review.keyFinding} Verified UK lab review by ${review.author} in ${review.location}.`,
        thumbnailUrl: review.thumbnail.startsWith('http') ? review.thumbnail : `${SITE_URL}${review.thumbnail}`,
        uploadDate: '2026-09-01T10:00:00+01:00',
        contentUrl: review.videoUrl.startsWith('http') ? review.videoUrl : `${SITE_URL}${review.videoUrl}`,
        embedUrl: review.videoUrl.startsWith('http') ? review.videoUrl : `${SITE_URL}${review.videoUrl}`,
        duration: 'PT3M15S',
        author: {
          '@type': 'Person',
          name: review.author,
          jobTitle: 'Biomedical QC Researcher'
        }
      }
    }))
  };
}

