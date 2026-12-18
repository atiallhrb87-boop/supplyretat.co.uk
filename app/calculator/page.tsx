import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, FlaskConical, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import ReconstitutionCalculator from '@/components/calculator/ReconstitutionCalculator';
import { getProductBySlug } from '@/lib/data/products';
import ProductCard from '@/components/product/ProductCard';

export const metadata: Metadata = constructMetadata({
  title: 'Peptide Reconstitution & Syringe Calculator | UK Lab Tool',
  description: 'Interactive biochemical peptide reconstitution calculator. Calculate exact dilution math, mg/mL concentrations, and syringe unit tick marks for U-100, U-50, U-30.',
  path: '/calculator',
  keywords: [
    'retatrutide reconstitution & syringe dosage calculator',
    'biochemical dilution & reconstitution calculator',
    'interactive peptide reconstitution calculator',
    'bacteriostatic water',
    'u-100 u-50 u-30 insulin syringes',
    'retatrutide dosage',
  ],
});

export default function CalculatorPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Peptide Reconstitution Calculator', url: '/calculator' },
  ]);

  const faqs = [
    {
      question: 'How do I calculate peptide concentration from reconstitution volume?',
      answer: 'Divide the total peptide mass in milligrams by the volume of bacteriostatic water added in milliliters. For example, 40mg of Retatrutide dissolved in 2.0ml of water yields a concentration of 20mg/ml.',
    },
    {
      question: 'What is the difference between U-100, U-50, and U-30 insulin syringes?',
      answer: 'All standard U-100 insulin syringes have 100 units per milliliter (0.01ml per unit). A U-100 syringe holds 1.0ml total (100 units), a U-50 holds 0.5ml total (50 units), and a U-30 holds 0.3ml total (30 units). The unit-to-volume ratio remains identical across all three.',
    },
    {
      question: 'Why must bacteriostatic water be used instead of sterile saline?',
      answer: 'Bacteriostatic water contains 0.9% benzyl alcohol, which inhibits microbial growth and preserves sterility during repeated needle punctures over a 28-day laboratory testing cycle.',
    },
  ];

  const faqSchema = generateFAQSchema(faqs);

  const bacWater = getProductBySlug('pfizer-bac-30ml');
  const retatrutide40 = getProductBySlug('reta-50mg');

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema]} />

      <div className="min-h-screen bg-slate-950 text-slate-100">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <nav className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-cyan-400 font-medium">
                Biochemical Reconstitution Calculator
              </span>
            </nav>
          </div>
        </div>

        {/* Header Hero */}
        <div className="border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-7xl mx-auto px-6 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono uppercase tracking-wider">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Free Laboratory Utility Tool</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Biochemical Dilution & Reconstitution Calculator
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Eliminate concentration calculation errors. Select vial mass, diluent volume, and target dose to generate visual syringe barrel graduations and laboratory SOP notes.
            </p>
          </div>
        </div>

        {/* Calculator Main Section */}
        <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
          <ReconstitutionCalculator initialPeptideMg={40} initialWaterMl={2.0} initialDoseMg={2.0} />

          {/* Diluent & Reagent Requisitions */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Reconstitution Reagents & Recommended Vials
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Analytical grade bacteriostatic water and triple-tested Retatrutide vials for laboratory use.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {bacWater && <ProductCard product={bacWater} />}
              {retatrutide40 && <ProductCard product={retatrutide40} />}
            </div>
          </div>

          {/* Calculator FAQs */}
          <div className="pt-8 border-t border-slate-800">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Reconstitution Frequently Asked Questions</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Laboratory Dilution & Syringe Standards
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="text-sm font-semibold text-white">{faq.question}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
