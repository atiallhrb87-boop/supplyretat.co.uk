'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Truck, Award, ArrowRight, FileCheck, CheckCircle2, FlaskConical, Sparkles, ChevronRight, Search, Video, Play, Star } from 'lucide-react';
import { Product } from '@/lib/types';
import { VIDEO_REVIEWS } from '@/lib/data/videoReviews';
import ProductCard from '../product/ProductCard';
import ReconstitutionCalculator from '../calculator/ReconstitutionCalculator';
import SeoBlueprintModal from '../seo/SeoBlueprintModal';
import HeroSlider from './HeroSlider';

interface HomeClientProps {
  products: Product[];
}

export default function HomeClient({ products }: HomeClientProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isBlueprintOpen, setIsBlueprintOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.strength.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      // Category tab filter
      if (activeFilter === 'all') return true;
      if (activeFilter === 'retatrutide') return p.name.toLowerCase().includes('retatrutide');
      if (activeFilter === 'pens') return p.format === 'Multi-Dose Pen';
      if (activeFilter === 'vials') return p.format === 'Lyophilized Vial';
      if (activeFilter === 'metabolic-research') return p.category === 'metabolic-research';
      if (activeFilter === 'recovery-research') return p.category === 'recovery-research';
      if (activeFilter === 'peptide-blends') return p.category === 'peptide-blends';
      if (activeFilter === 'hormone-research') return p.category === 'hormone-research';
      if (activeFilter === 'nootropic-research') return p.category === 'nootropic-research';
      if (activeFilter === 'research-supplies') return p.category === 'research-supplies';
      return true;
    });
  }, [products, activeFilter, searchQuery]);

  return (
    <>
      {/* SECTION 1: End-to-End Revolution Slider */}
      <section className="relative w-full">
        <HeroSlider />
      </section>

      {/* SECTION 1B: 4-Column KPI Strip & Quick Actions */}
      <section className="relative border-b border-slate-800 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>UK & EU RESEARCH PEPTIDE SOURCING INFRASTRUCTURE</span>
              <span aria-hidden="true">·</span>
              <span>66 ACTIVE CLINICAL COMPOUNDS</span>
            </div>
            <button
              onClick={() => setIsBlueprintOpen(true)}
              className="px-3.5 py-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 bg-slate-950/80 hover:bg-slate-900 border border-cyan-800/50 rounded-lg transition-colors inline-flex items-center gap-1.5 shrink-0 self-start sm:self-auto shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inspect Enterprise SEO Blueprint</span>
            </button>
          </div>



          {/* 4-Column KPI Strip Full-Width Row Below Split */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-800/80">
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                AVAILABLE COMPOUNDS
              </span>
              <div className="text-2xl font-bold font-mono text-white tabular-nums">
                66 <span className="text-xs font-normal text-slate-400">Products</span>
              </div>
              <div className="text-[11px] text-emerald-400 font-mono mt-0.5">
                Full Scraped Catalog Imported
              </div>
            </div>

            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                DISPATCH TIME
              </span>
              <div className="text-2xl font-bold font-mono text-white tabular-nums">
                &lt; 24 <span className="text-xs font-normal text-slate-400">Hours</span>
              </div>
              <div className="text-[11px] text-cyan-400 font-mono mt-0.5">
                Royal Mail Guaranteed 1PM
              </div>
            </div>

            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                PRICE DISCOUNTS
              </span>
              <div className="text-2xl font-bold font-mono text-white tabular-nums">
                Up to 15 <span className="text-xs font-normal text-slate-400">%</span>
              </div>
              <div className="text-[11px] text-emerald-400 font-mono mt-0.5">
                3x, 5x, 10x Pack Tiers Active
              </div>
            </div>

            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                CERTIFIED PURITY
              </span>
              <div className="text-2xl font-bold font-mono text-white tabular-nums">
                ≥ 99.2 <span className="text-xs font-normal text-slate-400">%</span>
              </div>
              <div className="text-[11px] text-cyan-400 font-mono mt-0.5">
                HPLC/MS Batch Verified
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Complete Catalog Grid with Search and Multi-Category Filters */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
                Comprehensive Research Catalog ({filteredProducts.length} Compounds)
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                All Research Compounds & Multi-Dose Pens
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Scraped directly with accurate UK pricing, volume discount tiers, and real laboratory images.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search compound, pen, or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Interactive Filter Tabs (Functional Buttons) */}
          <div className="flex items-center gap-1.5 p-1.5 bg-slate-900/90 rounded-xl border border-slate-800 overflow-x-auto">
            {[
              { id: 'all', label: 'All Compounds (66)' },
              { id: 'retatrutide', label: 'Retatrutide (All)' },
              { id: 'pens', label: 'Multi-Dose Pens' },
              { id: 'vials', label: 'Lyophilized Vials' },
              { id: 'metabolic-research', label: 'Metabolic' },
              { id: 'recovery-research', label: 'Recovery (BPC/TB)' },
              { id: 'peptide-blends', label: 'Blends' },
              { id: 'hormone-research', label: 'Hormones' },
              { id: 'nootropic-research', label: 'Nootropics' },
              { id: 'research-supplies', label: 'Lab Supplies' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  activeFilter === tab.id
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <p className="text-slate-400 text-sm">
                No compounds matched your search query. Try clearing your filters.
              </p>
              <button
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg inline-block transition-colors"
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: Interactive Reconstitution & Syringe Dosage Tool Spotlight */}
      <section className="py-16 bg-slate-900/40 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
              Precision Laboratory Utility
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Peptide Dilution & Syringe Dosage Calculator
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Eliminate dilution calculation errors. Select Retatrutide mass, bacteriostatic water volume, and syringe type to render live SVG plunger ticks and generate reproducible laboratory protocol SOP notes.
            </p>
          </div>

          <ReconstitutionCalculator initialPeptideMg={50} initialWaterMl={2.0} initialDoseMg={2.0} />
        </div>
      </section>

      {/* SECTION 4: 32 Verified Video Reviews & Evidence */}
      <section className="py-16 border-b border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
                <Video className="w-4 h-4" />
                <span>32 Verified UK Peer Video Reviews</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Independent Laboratory Video Evidence & Reviews
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Unfiltered video inspections from verified biomedical investigators across London, Cambridge, Oxford, and Manchester.
              </p>
            </div>
            <Link
              href="/video-reviews"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 shrink-0"
            >
              <span>View All 32 Video Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VIDEO_REVIEWS.slice(0, 4).map((review) => (
              <Link
                key={review.id}
                href="/video-reviews"
                className="group bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                  <Image
                    src={review.thumbnail}
                    alt={review.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-slate-950 ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                    {review.duration}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-cyan-400 block mb-1">
                      {review.category}
                    </span>
                    <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                      {review.title}
                    </h3>
                    <p className="text-[11px] text-slate-300 mt-1 line-clamp-2 italic leading-relaxed">
                      &ldquo;{review.keyFinding}&rdquo;
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="truncate">{review.author} ({review.location})</span>
                    <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
                      <Star className="w-2.5 h-2.5 fill-amber-400" />
                      <span className="text-[10px] font-mono text-white ml-0.5">5.0</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Research Silo & E-E-A-T Knowledge Hub */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
                Informational & Commercial Intent Silos
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Peer-Reviewed Research & Regulatory Guides
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Deep analysis on GLP-1/GIP/GCGR pharmacology, UK compliance, and analytical testing standards.
              </p>
            </div>
            <Link
              href="/research/what-is-retatrutide-triple-agonist-mechanism"
              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 shrink-0"
            >
              <span>Explore Research Library</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div className="space-y-3">
                <div className="text-xs font-mono text-cyan-400">PHARMACOKINETICS</div>
                <h3 className="text-base font-bold text-white">
                  <Link href="/research/what-is-retatrutide-triple-agonist-mechanism" className="hover:text-cyan-300">
                    What is Retatrutide? Triple Agonist Mechanics vs Tirzepatide
                  </Link>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  How glucagon receptor recruitment accelerates hepatic fatty acid beta-oxidation and energy expenditure beyond dual incretins.
                </p>
              </div>
              <Link
                href="/research/what-is-retatrutide-triple-agonist-mechanism"
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 pt-4 border-t border-slate-800/80 inline-flex items-center gap-1.5"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div className="space-y-3">
                <div className="text-xs font-mono text-emerald-400">UK COMPLIANCE</div>
                <h3 className="text-base font-bold text-white">
                  <Link href="/research/are-peptides-legal-in-the-uk-research-compliance" className="hover:text-cyan-300">
                    Are Peptides Legal in the UK? 2026 Laboratory Research Law
                  </Link>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Clear legal analysis of Human Medicines Regulations 2012, MHRA guidelines, and non-clinical research use exemptions.
                </p>
              </div>
              <Link
                href="/research/are-peptides-legal-in-the-uk-research-compliance"
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 pt-4 border-t border-slate-800/80 inline-flex items-center gap-1.5"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div className="space-y-3">
                <div className="text-xs font-mono text-cyan-400">ANALYTICAL CHEMISTRY</div>
                <h3 className="text-base font-bold text-white">
                  <Link href="/research/hplc-mass-spectrometry-purity-testing-standards" className="hover:text-cyan-300">
                    Reading HPLC & Mass Spectrometry Reports (COA)
                  </Link>
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  How reverse-phase chromatography separates impurities and electrospray ionization confirms sequence authenticity.
                </p>
              </div>
              <Link
                href="/research/hplc-mass-spectrometry-purity-testing-standards"
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 pt-4 border-t border-slate-800/80 inline-flex items-center gap-1.5"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Blueprint Modal */}
      <SeoBlueprintModal
        isOpen={isBlueprintOpen}
        onClose={() => setIsBlueprintOpen(false)}
      />
    </>
  );
}
