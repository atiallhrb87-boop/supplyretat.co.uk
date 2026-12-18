import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Mail, Truck, ShieldCheck, Clock, MapPin, Phone, HelpCircle } from 'lucide-react';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import ContactClient from '@/components/contact/ContactClient';

export const metadata: Metadata = constructMetadata({
  title: 'Contact SUPPLY-RETA UK | Secure Laboratory Inquiries & Shipping',
  description: 'Reach our Cambridge Science Park laboratory sourcing team. Next-day UK cold-chain delivery via Royal Mail Special Delivery Guaranteed by 1:00 PM.',
  path: '/contact',
  keywords: [
    'contact retatrutide supplier uk',
    'peptide shipping uk',
    'cold chain royal mail special delivery',
    'cambridge science park laboratory',
    'peptide wholesale inquiry',
  ],
});

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Inquiries & Shipping', url: '/contact' },
  ]);

  const faqs = [
    {
      question: 'What courier service is used for UK domestic peptide orders?',
      answer: 'All orders are dispatched exclusively via Royal Mail Special Delivery Guaranteed by 1:00 PM with end-to-end barcode tracking and signature upon delivery.',
    },
    {
      question: 'How do you guarantee temperature integrity during transit?',
      answer: 'Peptides and multi-dose pens are sealed inside heavy-duty multi-layer vacuum thermal insulated foil pouches containing non-toxic slow-thawing eutectic gel pods maintaining 2°C to 8°C for up to 72 hours.',
    },
    {
      question: 'Is laboratory packaging discreet?',
      answer: 'Yes. All shipments are packaged in unmarked, tamper-evident rigid cardboard laboratory boxes with neutral sender documentation to ensure complete confidentiality.',
    },
    {
      question: 'What is the cutoff time for same-day dispatch?',
      answer: 'Orders confirmed prior to 3:00 PM GMT Monday through Friday are packed under cold-chain conditions and dispatched same-day.',
    },
  ];

  const faqSchema = generateFAQSchema(faqs);

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema]} />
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
                Inquiries & Cold-Chain Shipping
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <div className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-7xl mx-auto px-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              <span>Direct Laboratory Support</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Establish Contact With Our Laboratory Sourcing Team
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Submit custom batch synthesis requests, institutional requisition inquiries, or track your temperature-controlled UK domestic delivery.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
          <ContactClient />

          {/* Shipping FAQs */}
          <div className="pt-8 border-t border-slate-800">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Logistics & Handling Knowledge Base</span>
              </div>
              <h3 className="text-xl font-bold text-white">Shipping & Customs Compliance FAQs</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
