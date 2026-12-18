import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, FlaskConical, HelpCircle, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import ReconstitutionCalculator from '@/components/calculator/ReconstitutionCalculator';
import { getProductBySlug } from '@/lib/data/products';
import ProductCard from '@/components/product/ProductCard';

export const metadata: Metadata = constructMetadata({
  title: 'Retatrutide Dosage & Reconstitution Guide | Syringe Math',
  description: 'Clinical Retatrutide mixing and dosage calculations. Reconstitution volumes with Bacteriostatic Water, syringe tick marks for U-100, U-50, and storage protocols.',
  path: '/dosage',
  keywords: [
    'retatrutide dosage guide',
    'retatrutide reconstitution calculator',
    'peptide mixing guide uk',
    'bacteriostatic water ratio',
    'u-100 insulin syringe retatrutide',
  ],
});

export default function DosagePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Dosage Guide', url: '/dosage' },
  ]);

  const faqs = [
    {
      question: 'How do I mix Retatrutide with Bacteriostatic Water?',
      answer: 'Clean the rubber stopper with an alcohol wipe. Slowly introduce 2.0ml of Bacteriostatic Water aiming down the inside glass wall to avoid foaming. Swirl gently until dissolved; never shake violently.',
    },
    {
      question: 'How do I measure doses on a U-100 insulin syringe?',
      answer: 'With 40mg reconstituted in 2.0ml BAC water, concentration is 20mg/ml. On a U-100 syringe (100 units = 1.0ml), 1 unit = 0.2mg. A 2.0mg dose equals exactly 10 units.',
    },
    {
      question: 'How long can reconstituted Retatrutide be stored?',
      answer: 'Once reconstituted with 0.9% benzyl alcohol Bacteriostatic Water, store at 2°C to 8°C in a refrigerator. Maintain peptide integrity for up to 28 days.',
    },
  ];

  const faqSchema = generateFAQSchema(faqs);
  const retatrutide50 = getProductBySlug('reta-50mg');
  const bacWater = getProductBySlug('pfizer-bac-30ml');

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
                Clinical Dosage & Mixing Guide
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <div className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-7xl mx-auto px-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono uppercase tracking-wider">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Laboratory Analytical Guide</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Clinical Retatrutide Dosage & Mixing Guide
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Standard operating procedures for reconstituting lyophilized Retatrutide vials and calculating exact volumetric syringe draw units.
            </p>
          </div>
        </div>

        {/* Interactive Calculator Section */}
        <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
          <ReconstitutionCalculator initialPeptideMg={50} initialWaterMl={2.0} initialDoseMg={2.5} />

          {/* Standard Mixing Protocol */}
          <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
            <div className="space-y-1">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Step-by-Step SOP
              </div>
              <h2 className="text-xl font-bold text-white">
                Reconstitution Laboratory Protocol
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 font-mono font-bold flex items-center justify-center">
                  01
                </div>
                <h3 className="font-bold text-white">Sterilization & Venting</h3>
                <p className="text-slate-400 leading-relaxed">
                  Remove flip-off seal from both vials. Wipe stoppers with 70% isopropyl alcohol swabs. Allow surface to dry fully.
                </p>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 font-mono font-bold flex items-center justify-center">
                  02
                </div>
                <h3 className="font-bold text-white">Controlled Dilution</h3>
                <p className="text-slate-400 leading-relaxed">
                  Draw desired Bacteriostatic Water volume into syringe. Insert needle at a 45° angle, letting solvent trickle down the glass wall.
                </p>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 font-mono font-bold flex items-center justify-center">
                  03
                </div>
                <h3 className="font-bold text-white">Gentle Dissolution</h3>
                <p className="text-slate-400 leading-relaxed">
                  Swirl vial gently in a circular motion until the lyophilized cake fully dissolves. Store immediately at 2°C to 8°C.
                </p>
              </div>
            </div>
          </div>

          {/* Related Supplies Grid */}
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white">
                Recommended Reconstitution Supplies
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Authentic reagents and certified Retatrutide vials for laboratory cohorts.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {bacWater && <ProductCard product={bacWater} />}
              {retatrutide50 && <ProductCard product={retatrutide50} />}
            </div>
          </div>

          {/* FAQs */}
          <div className="pt-8 border-t border-slate-800">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Dosage & Reconstitution FAQs</span>
              </div>
              <h3 className="text-xl font-bold text-white">Frequently Asked Questions</h3>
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
