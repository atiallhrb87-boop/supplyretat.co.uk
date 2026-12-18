import React from 'react';
import type { Metadata } from 'next';
import { getAllProducts } from '@/lib/data/products';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import ShopCatalogClient from '@/components/shop/ShopCatalogClient';

export const metadata: Metadata = constructMetadata({
  title: 'Clinical Retatrutide Sourcing Catalog | Shop Peptides',
  description: 'Explore our catalog of 66 certified research peptides. Lyophilized vials, multi-dose pens, HPLC/MS batch analysis included. Next-day UK cold-chain delivery.',
  path: '/shop',
  keywords: [
    'shop peptides uk',
    'buy retatrutide peptides uk',
    'alluvi retatrutide 40mg pen',
    'retatrutide lyophilized vials',
    'bpc-157 tb-500 uk',
    'research peptides catalog',
  ],
});

export default function ShopPage() {
  const products = getAllProducts();

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Shop Peptides', url: '/shop' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ShopCatalogClient products={products} />
    </>
  );
}
