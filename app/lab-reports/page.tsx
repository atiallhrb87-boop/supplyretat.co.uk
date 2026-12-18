import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Award, ShieldCheck, CheckCircle2, FileText, FlaskConical, ExternalLink } from 'lucide-react';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import { getAllProducts } from '@/lib/data/products';
import LabReportsClient from '@/components/lab/LabReportsClient';

export const metadata: Metadata = constructMetadata({
  title: 'Retatrutide HPLC Lab Reports & Purity Certificates | UK',
  description: 'Verified reverse-phase HPLC chromatograms and electrospray mass spectrometry reports for all Retatrutide batches. 99%+ certified chemical purity in UK labs.',
  path: '/lab-reports',
  keywords: [
    'retatrutide hplc lab reports',
    'certificate of analysis coa',
    'peptide purity testing uk',
    'triple mass spectrometry tested',
    'reverse-phase hplc assays',
  ],
});

export default function LabReportsPage() {
  const products = getAllProducts();

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Lab Quality & Assays', url: '/lab-reports' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="min-h-screen bg-slate-950 text-slate-100">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <nav className="flex items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-cyan-400 font-medium">
                Lab Quality & Analytical Assays
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <div className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-7xl mx-auto px-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Accredited Analytical Testing</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Laboratory Assays & Quality Verification
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Every production lot undergoes rigorous independent verification utilizing reverse-phase HPLC chromatography, electrospray mass spectrometry, and chromogenic endotoxin testing.
            </p>
          </div>
        </div>

        {/* Interactive Client Hub */}
        <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
          <LabReportsClient products={products} />
        </main>
      </div>
    </>
  );
}
