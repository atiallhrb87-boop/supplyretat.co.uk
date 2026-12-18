'use client';

import React, { useState } from 'react';
import { X, Globe, Layers, Link2, Zap, ShieldAlert, Code, CheckCircle, Copy, Terminal } from 'lucide-react';

interface SeoBlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SeoBlueprintModal({ isOpen, onClose }: SeoBlueprintModalProps) {
  const [activeTab, setActiveTab] = useState<'blueprint' | 'architecture' | 'schema' | 'linking' | 'cwv'>('blueprint');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                Enterprise SEO & Technical Growth Architecture
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                Google SERP Dominance & Technical Blueprint
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 py-2 border-b border-slate-800 bg-slate-950/40 overflow-x-auto">
          {[
            { id: 'blueprint', label: '1. Master Strategy', icon: Terminal },
            { id: 'architecture', label: '2. Next.js App Router Structure', icon: Layers },
            { id: 'schema', label: '3. Schema.org (JSON-LD)', icon: Code },
            { id: 'linking', label: '4. Siloing & Link Equity', icon: Link2 },
            { id: 'cwv', label: '5. Core Web Vitals (95+)', icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300 flex-1">
          {activeTab === 'blueprint' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-400" />
                  Executive Organic Growth Thesis
                </h4>
                <p className="leading-relaxed text-slate-300">
                  To dominate UK and European SERPs for high-commercial terms like <em>&quot;buy retatrutide uk&quot;</em> and <em>&quot;retatrutide 40mg pen&quot;</em>, our Next.js architecture operates on an <strong>Intent-Separated Silo Model</strong>:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                    <div className="font-semibold text-cyan-400 uppercase text-[11px] mb-1">Transactional Silo</div>
                    <p className="text-[11px] text-slate-400">Targeting immediate buyers with pricing, stock status, Royal Mail Special Delivery guarantees, and 1-click cart flow.</p>
                  </div>
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                    <div className="font-semibold text-cyan-400 uppercase text-[11px] mb-1">Commercial Silo</div>
                    <p className="text-[11px] text-slate-400">Comparing Retatrutide vs Tirzepatide/Semaglutide, vial vs pen formats, and 10mg vs 40mg batch options.</p>
                  </div>
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                    <div className="font-semibold text-cyan-400 uppercase text-[11px] mb-1">Informational Silo</div>
                    <p className="text-[11px] text-slate-400">Capturing UK legality, HPLC testing explanations, and interactive reconstitution calculation with hard anchor links.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <h4 className="text-sm font-bold text-white">Target Keyword SERP Grid</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                        <th className="py-2">Search Query</th>
                        <th className="py-2">Intent Type</th>
                        <th className="py-2">Target URL Pattern</th>
                        <th className="py-2">SERP Snippet Feature</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-[11px]">
                      <tr>
                        <td className="py-2 text-white">buy retatrutide uk</td>
                        <td className="text-cyan-400">Transactional</td>
                        <td>/products/retatrutide-lyophilized-peptide-vial-40mg</td>
                        <td>Product Schema, £ Price, Review Stars</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-white">alluvi retatrutide 40mg pen where to buy</td>
                        <td className="text-cyan-400">Transactional</td>
                        <td>/products/alluvi-retatrutide-40mg-injectable-pen</td>
                        <td>InStock Badge, Delivery Estimate</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-white">retatrutide vs tirzepatide</td>
                        <td className="text-amber-400">Commercial</td>
                        <td>/research/what-is-retatrutide-triple-agonist-mechanism</td>
                        <td>AI Overview Citation, Table Snippet</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-white">peptide reconstitution calculator uk</td>
                        <td className="text-emerald-400">Interactive Tool</td>
                        <td>/calculator</td>
                        <td>WebApplication Schema, Direct Answer</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-white">are peptides legal in the uk</td>
                        <td className="text-purple-400">Informational</td>
                        <td>/research/are-peptides-legal-in-the-uk-research-compliance</td>
                        <td>People Also Ask (PAA) Box</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">Next.js App Router Scalable Folder Structure</span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `app/
├── layout.tsx                   # Root HTML, Global CSS, Viewport, WebApplication JSON-LD
├── page.tsx                     # Commercial Hub & Conversion Hero (SSR/ISR)
├── globals.css                  # Tailwind v4, Tabular Numeral rules
├── sitemap.ts                   # Dynamic automated sitemap.xml generator
├── robots.ts                    # Optimized robots.txt blocking faceted crawl waste
├── calculator/
│   └── page.tsx                 # Interactive Peptide Reconstitution Calculator
├── products/
│   └── [slug]/
│       ├── page.tsx             # Transactional PDPs with Product/Offer JSON-LD
│       └── generateMetadata.ts  # Programmatic Meta, Canonical URL
├── categories/
│   └── [category]/
│       └── page.tsx             # Semantic Category Silos & Filter Hubs
├── research/
│   └── [slug]/
│       └── page.tsx             # Informational Silo Guides with Contextual Anchor Injections
lib/
├── data/
│   ├── products.ts              # Net peptide content, HPLC spectra, CAS data
│   ├── categories.ts            # Category definitions and keyword maps
│   └── articles.ts              # Long-form research guides
├── seo/
│   ├── metadata.ts              # Programmatic metadata utility
│   └── schema-generators.ts     # Schema.org JSON-LD factories
components/
├── layout/                      # Navbar (Top Bar Contract) & Footer
├── calculator/                  # Interactive visual SVG syringe engine
├── hplc/                        # Real-time UV chromatogram COA viewer
├── cart/                        # CartDrawer & Checkout Requisition simulator
└── seo/                         # JsonLd script injector`,
                      'folder'
                    )
                  }
                  className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedCode === 'folder' ? 'Copied!' : 'Copy Structure'}</span>
                </button>
              </div>

              <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] text-cyan-300 leading-relaxed overflow-x-auto">
{`app/
├── layout.tsx                   # Root HTML, Global CSS, Viewport, WebApplication JSON-LD
├── page.tsx                     # Commercial Hub & Conversion Hero (SSR/ISR)
├── globals.css                  # Tailwind v4, Tabular Numeral rules
├── sitemap.ts                   # Dynamic automated sitemap.xml generator
├── robots.ts                    # Optimized robots.txt blocking faceted crawl waste
├── calculator/
│   └── page.tsx                 # Interactive Peptide Reconstitution Calculator
├── products/
│   └── [slug]/
│       └── page.tsx             # Transactional PDPs with Product/Offer JSON-LD
├── categories/
│   └── [category]/
│       └── page.tsx             # Semantic Category Silos & Filter Hubs
├── research/
│   └── [slug]/
│       └── page.tsx             # Informational Silo Guides with Contextual Anchor Injections
lib/
├── data/products.ts             # Net peptide content, HPLC spectra, CAS data
├── seo/metadata.ts              # Programmatic metadata utility (<60 chars title, <160 chars desc)
└── seo/schema-generators.ts     # Schema.org JSON-LD factories (Product, FAQPage, Organization)`}
              </pre>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4">
              <p className="text-slate-300">
                Active Schema.org JSON-LD structured data embedded into HTML headers for Google Rich Results:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="font-semibold text-cyan-400">Product & Offer Schema</div>
                  <p className="text-[11px] text-slate-400">
                    Includes price (£ GBP), currency, InStock status, batch SKU, MPN (CAS number), review rating (4.98/5), and Royal Mail delivery time.
                  </p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="font-semibold text-cyan-400">FAQPage Schema</div>
                  <p className="text-[11px] text-slate-400">
                    Captures <strong>People Also Ask (PAA)</strong> SERP boxes and feeds Google AI Overviews with structured questions.
                  </p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="font-semibold text-cyan-400">MedicalBusiness / Organization</div>
                  <p className="text-[11px] text-slate-400">
                    Establishes brand entity authority with Cambridge Science Park NAP, UKAS laboratory credentials, and UK/EU service area.
                  </p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                  <div className="font-semibold text-cyan-400">BreadcrumbList Schema</div>
                  <p className="text-[11px] text-slate-400">
                    Builds clean SERP breadcrumb trails (Home &gt; Retatrutide Vials &gt; 40mg Vial) directly in Google snippets.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'linking' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white">Internal Linking & Equity Funneling Architecture</h4>
              <p className="text-slate-300 leading-relaxed">
                Google ranks pages based on topic authority and internal link equity. Our internal linking engine enforces a strict pyramid:
              </p>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] space-y-2">
                <div className="text-amber-400 font-bold">LEVEL 1: Informational Silos (Top of Funnel)</div>
                <div className="pl-4 text-slate-400">
                  Article: &quot;What is Retatrutide?&quot; ➔ Contextual Anchor: <span className="text-cyan-400">&quot;Alluvi Retatrutide 40mg Injectable Pen&quot;</span>
                </div>
                <div className="pl-4 text-slate-400">
                  Article: &quot;Are Peptides Legal in the UK?&quot; ➔ Contextual Anchor: <span className="text-cyan-400">&quot;Buy Retatrutide Peptides UK&quot;</span>
                </div>
                <div className="pl-4 text-slate-400">
                  Tool: &quot;Reconstitution Calculator&quot; ➔ Contextual Anchor: <span className="text-cyan-400">&quot;Bacteriostatic Water 30ml&quot;</span>
                </div>
                <div className="text-cyan-400 font-bold pt-2">LEVEL 2: Commercial Category Hubs</div>
                <div className="pl-4 text-slate-400">
                  Category: &quot;/categories/retatrutide-pens&quot; ➔ Direct product cards with canonical mapping.
                </div>
                <div className="text-emerald-400 font-bold pt-2">LEVEL 3: Transactional PDPs (Conversion Goal)</div>
                <div className="pl-4 text-slate-400">
                  PDPs have zero external leaky links, high-conversion purchase modules, and related cohort links.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cwv' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white">Core Web Vitals 95+ Engineering Specifications</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                  <span className="text-xs font-bold text-emerald-400">LCP &lt; 1.2s</span>
                  <div className="text-white font-semibold">Largest Contentful Paint</div>
                  <p className="text-slate-400 text-[11px]">
                    Next/image AVIF/WebP generation with priority loading on above-the-fold hero, strict dimension reservations.
                  </p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                  <span className="text-xs font-bold text-emerald-400">CLS = 0.00</span>
                  <div className="text-white font-semibold">Cumulative Layout Shift</div>
                  <p className="text-slate-400 text-[11px]">
                    Zero layout jump via fixed container aspect ratios, font-display: swap, and pre-allocated UI dimensions.
                  </p>
                </div>
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                  <span className="text-xs font-bold text-emerald-400">INP &lt; 50ms</span>
                  <div className="text-white font-semibold">Interaction to Next Paint</div>
                  <p className="text-slate-400 text-[11px]">
                    Lean component bundles, zero heavy external tracking libraries, fast DOM updates via optimized React 19 state.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Engineered for Googlebot Desktop & Smartphone crawlers.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors"
          >
            Close Blueprint
          </button>
        </div>
      </div>
    </div>
  );
}
