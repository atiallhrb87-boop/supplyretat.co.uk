import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Filter, ShieldCheck, ArrowRight, Award } from 'lucide-react';
import { CATEGORIES, getCategoryInfo, getAllCategories } from '@/lib/data/categories';
import { getProductsByCategory } from '@/lib/data/products';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import ProductCard from '@/components/product/ProductCard';

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getAllCategories().map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: catSlug } = await params;
  const category = getCategoryInfo(catSlug);

  if (!category) {
    return constructMetadata({
      title: 'Category Not Found | ApexPeptides UK',
      description: 'The requested peptide category could not be located.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: category.metaTitle,
    description: category.metaDescription,
    path: `/categories/${category.slug}`,
    keywords: category.primaryKeywords,
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: catSlug } = await params;
  const category = getCategoryInfo(catSlug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(catSlug);

  const breadcrumbs = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: category.name, url: `/categories/${category.slug}` },
  ]);

  const categoryFaqs = [
    {
      question: `Are all compounds in ${category.name} HPLC verified?`,
      answer: `Yes. Every batch in our ${category.name} collection is tested to 99%+ chemical purity with published UV-214nm chromatograms and Mass Spectrometry identity confirmations.`,
    },
    {
      question: 'What is the UK dispatch timeframe?',
      answer: 'Orders confirmed prior to 3:00 PM GMT are packed in temperature-controlled thermal cold-chain insulation and dispatched via Royal Mail Special Delivery Guaranteed by 1:00 PM next business day.',
    },
  ];

  const faqSchema = generateFAQSchema(categoryFaqs);

  return (
    <>
      <JsonLd data={[breadcrumbs, faqSchema]} />

      <div className="min-h-screen bg-slate-950 text-slate-100">
        {/* Breadcrumb Strip */}
        <div className="border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <nav className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-cyan-400 font-medium">
                {category.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Category Hero Banner */}
        <div className="border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>{category.heroBadge} · UK Domestic Stock</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {category.h1}
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                {category.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
                  <ShieldCheck className="w-4 h-4" />
                  99%+ HPLC Certified
                </span>
                <span>·</span>
                <span>{products.length} Laboratory Batches Available</span>
                <span>·</span>
                <span>Royal Mail 1PM Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Product Grid */}
        <main className="max-w-7xl mx-auto px-6 py-12">
          {products.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <p className="text-slate-400 text-sm">
                No active batches currently listed in this silo. Check back after our next scheduled batch release.
              </p>
              <Link
                href="/"
                className="px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg inline-block transition-colors"
              >
                Return to Full Laboratory Catalog
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Cross-Silo Resource Banner (SEO Link Equity Pass) */}
          <div className="mt-16 p-8 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Related Research Protocol & Documentation
              </div>
              <h3 className="text-lg font-bold text-white">
                Preparing Solutions: Bacteriostatic Water Dilution Guide
              </h3>
              <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                Learn precise reconstituted concentration math and view our interactive U-100, U-50, and U-30 insulin syringe barrel visualization for zero-error aliquot preparation.
              </p>
            </div>

            <Link
              href="/calculator"
              className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors shrink-0 inline-flex items-center gap-2"
            >
              <span>Open Syringe Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
