import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Truck, Award, CheckCircle2, FlaskConical, FileText, ChevronRight, HelpCircle } from 'lucide-react';
import { PRODUCTS, getProductBySlug, getAllProducts } from '@/lib/data/products';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateProductSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import PdpPurchaseModule from '@/components/product/PdpPurchaseModule';
import ReconstitutionCalculator from '@/components/calculator/ReconstitutionCalculator';
import ProductCard from '@/components/product/ProductCard';
import ProductVideoReviews from '@/components/product/ProductVideoReviews';
import { getVideoReviewsByProduct, VIDEO_REVIEWS } from '@/lib/data/videoReviews';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return constructMetadata({
      title: 'Product Not Found | ApexPeptides UK',
      description: 'The requested research compound could not be located in our UK laboratory inventory.',
      noIndex: true,
    });
  }

  // Strictly craft front-loaded title under 60 characters
  // e.g. "Buy Retatrutide 40mg Pen UK | 99.4% HPLC | Apex"
  const title = `Buy ${product.name} | ${product.purityPercent}% HPLC | ApexPeptides UK`;

  // Craft description under 160 characters with direct CTA and trust signals
  const description = `Buy ${product.name} in the UK. Batch #${product.batchId} tested ${product.purityPercent}% HPLC purity. Royal Mail Special Delivery Guaranteed by 1PM. COA included.`;

  return constructMetadata({
    title,
    description,
    path: `/products/${product.slug}`,
    image: product.image,
    keywords: [...product.targetKeywords.transactional, ...product.targetKeywords.commercial],
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Related products for automated internal linking engine
  const relatedProducts = product.relatedSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is typeof product => Boolean(p));

  // Generate Schemas
  const productSchema = generateProductSchema(product);
  const faqSchema = generateFAQSchema(product.faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: product.categoryLabel, url: `/categories/${product.category}` },
    { name: product.name, url: `/products/${product.slug}` },
  ]);

  return (
    <>
      <JsonLd data={[productSchema, faqSchema, breadcrumbSchema]} />

      <div className="min-h-screen bg-slate-950 text-slate-100">
        {/* Breadcrumb Navigation Bar */}
        <div className="border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <nav className="flex items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <Link href={`/categories/${product.category}`} className="hover:text-white transition-colors">
                {product.categoryLabel}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-cyan-400 font-medium truncate max-w-xs">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Main PDP Grid: Split Gallery Left / Contiguous Purchase Module Right */}
        <main className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Visual Asset Gallery & Lab Report Verification */}
            <div className="lg:col-span-7 space-y-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
                <Image
                  src={product.image}
                  alt={`${product.name} - ${product.purityPercent}% HPLC Verified Laboratory Batch`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Batch Authentication Tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md border border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Batch #{product.batchId} Verified</span>
                  </div>
                  <div className="text-cyan-300">
                    Purity: <strong>{product.purityPercent}% HPLC</strong>
                  </div>
                </div>
              </div>

              {/* Chemical Specifications Panel */}
              <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-xl space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-cyan-400" />
                  Analytical Chemical Profile
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px] font-mono">CAS NUMBER</span>
                    <span className="font-mono text-white font-semibold">{product.casNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px] font-mono">NET MASS</span>
                    <span className="font-mono text-white font-semibold">{product.dosageMg} mg</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px] font-mono">MOL WEIGHT</span>
                    <span className="font-mono text-white font-semibold">{product.molecularWeight}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px] font-mono">FORMULA</span>
                    <span className="font-mono text-white font-semibold">{product.molecularFormula}</span>
                  </div>
                </div>

                {product.sequence && (
                  <div className="pt-2 border-t border-slate-800">
                    <span className="text-slate-400 block text-[11px] font-mono mb-1">
                      PRIMARY AMINO ACID SEQUENCE
                    </span>
                    <p className="font-mono text-[11px] text-cyan-300/90 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 break-all leading-relaxed">
                      {product.sequence}
                    </p>
                  </div>
                )}

                {/* Target Receptors */}
                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-400 block text-[11px] font-mono mb-1.5">
                    RECEPTOR BINDING TARGETS
                  </span>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {product.targetReceptors.map((target, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-slate-800 text-slate-200 rounded border border-slate-700/80 font-mono text-[11px]"
                      >
                        {target}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* In-depth Scientific Description */}
              <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-xl space-y-3">
                <h3 className="text-sm font-bold text-white">Scientific Overview & Synthesis Integrity</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {product.fullScientificDescription}
                </p>
                <div className="p-3 bg-slate-950 border border-slate-800/80 rounded-lg text-[11px] text-slate-400 font-mono">
                  <strong>Storage Protocol:</strong> {product.storageRequirements}
                </div>
              </div>
            </div>

            {/* Right Column: Contiguous Purchase Module */}
            <div className="lg:col-span-5 sticky top-24 space-y-6">
              <PdpPurchaseModule product={product} />

              {/* Trust Box */}
              <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>
                    <strong>Royal Mail Special Delivery:</strong> Same-day dispatch on orders placed before 3:00 PM GMT.
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong>Cold-Chain Protected:</strong> Vacuum insulated pouch with dry-ice packs guarantees peptide tertiary structure.
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>
                    <strong>UK Domestic Stock:</strong> 100% legal for in-vitro research in UK laboratories. Zero customs interception risks.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Interactive Reconstitution Tool Embedded for this Compound */}
          <div className="mt-16 pt-12 border-t border-slate-800">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white tracking-tight">
                Reconstitution & Syringe Dilution Guide for {product.name}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Configure your laboratory dilution ratios and view calculated tick marks on U-100, U-50, or U-30 insulin syringes.
              </p>
            </div>
            <ReconstitutionCalculator
              initialPeptideMg={product.dosageMg}
              initialWaterMl={2.0}
              initialDoseMg={product.dosageMg >= 20 ? 2.0 : 1.0}
            />
          </div>

          {/* Section: Verified Laboratory Video Reviews */}
          {(() => {
            const productReviews = getVideoReviewsByProduct(product.slug);
            const displayReviews = productReviews.length >= 2 ? productReviews : VIDEO_REVIEWS.slice(0, 3);
            return (
              <ProductVideoReviews
                productName={product.name}
                reviews={displayReviews}
              />
            );
          })()}

          {/* Section: Frequently Asked Questions (PAA Schema Capture) */}
          <div className="mt-16 pt-12 border-t border-slate-800">
            <div className="mb-8">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Frequently Answered Research Inquiries</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Laboratory FAQ: {product.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.faqs.map((faq, i) => (
                <div key={i} className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="text-sm font-semibold text-white">
                    {faq.question}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Related Research Compounds (Internal Linking Engine) */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 pt-12 border-t border-slate-800">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Related Research Compounds & Reagents
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Frequently researched in tandem for comparative binding assays.
                  </p>
                </div>
                <Link
                  href={`/categories/${product.category}`}
                  className="text-xs font-medium text-cyan-400 hover:text-cyan-300"
                >
                  View Full Category →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((relProduct) => (
                  <ProductCard key={relProduct.id} product={relProduct} />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
