import React from 'react';
import type { Metadata } from 'next';
import { getAllProducts } from '@/lib/data/products';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateOrganizationSchema, generateFAQSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import HomeClient from '@/components/home/HomeClient';

export const metadata: Metadata = constructMetadata({
  title: 'Buy Retatrutide UK | 99.4% HPLC Certified | SUPPLY-RETA',
  description: 'Buy certified 99%+ Retatrutide 40mg pens & lyophilized vials in the UK. Batch HPLC reports included. Royal Mail Special Delivery Guaranteed by 1PM.',
  path: '/',
  keywords: [
    'buy retatrutide uk',
    'retatrutide uk',
    'retatrutide 40mg pen',
    'alluvi retatrutide 40mg pen where to buy',
    'retatrutide pen price',
    'buy retatrutide peptides uk',
    'retatrutide uk supplier',
    'certified 99%+ purity uk & eu',
    'multi-dose pen system',
  ],
});

export default function HomePage() {
  const products = getAllProducts();

  // Root entity schema
  const orgSchema = generateOrganizationSchema();

  // Home FAQ schema for People Also Ask SERP real estate
  const homeFaqs = [
    {
      question: 'Where can I buy Retatrutide in the UK with verified HPLC testing?',
      answer: 'SUPPLY-RETA supplies 99.4%+ verified Retatrutide lyophilized vials (10mg, 20mg, 40mg, 50mg) and Alluvi 40mg multi-dose pens from Cambridge Science Park. Every batch includes an individual HPLC chromatogram and Mass Spectrometry report.',
    },
    {
      question: 'Are research peptides legal to buy and possess in the UK?',
      answer: 'Yes. Synthetic research peptides including Retatrutide and BPC-157 are legal to purchase and possess in the UK for in-vitro laboratory research and scientific experimentation under the Human Medicines Regulations 2012.',
    },
    {
      question: 'How are Retatrutide pens shipped to preserve peptide stability?',
      answer: 'All orders are dispatched via Royal Mail Special Delivery Guaranteed by 1:00 PM next business day, packed inside insulated cold-chain thermal mailers with frozen gel packs maintaining 2°C to 8°C.',
    },
    {
      question: 'What is the difference between Retatrutide and Tirzepatide (Mounjaro)?',
      answer: 'Tirzepatide is a dual agonist targeting GLP-1 and GIP receptors, whereas Retatrutide is a triple agonist adding glucagon receptor (GCGR) recruitment, which directly stimulates hepatic fatty acid oxidation and metabolic rate.',
    },
  ];

  const faqSchema = generateFAQSchema(homeFaqs);

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SUPPLY-RETA',
    url: process.env.APP_URL || 'https://ais-dev-36vfb3qfgydkoxnifycere-211561868014.europe-west2.run.app',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${process.env.APP_URL || ''}/products/{search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <JsonLd data={[orgSchema, websiteSchema, faqSchema]} />
      <HomeClient products={products} />
    </>
  );
}
