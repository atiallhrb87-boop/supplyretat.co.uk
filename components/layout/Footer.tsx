'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, Award, Send, CheckCircle2, Mail } from 'lucide-react';

export default function Footer() {
  const [quickForm, setQuickForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [quickError, setQuickError] = useState('');

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setQuickError('');

    try {
      const res = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'quick_inquiry',
          name: quickForm.name,
          email: quickForm.email,
          subject: `[Footer Quick Requisition] From ${quickForm.name}`,
          message: quickForm.message,
          metadata: {
            source: 'Website Footer Quick Form',
            destination: 'support@supplyretat.co.uk',
          },
        }),
      });

      const data = await res.json();
      if (typeof window !== 'undefined' && data.message) {
        window.dispatchEvent(
          new CustomEvent('supplyretat-new-email', {
            detail: { message: data.message },
          })
        );
      }
      if (!res.ok || !data.success || !data.emailSent) {
        throw new Error(data.error || 'Failed to send email via Zoho Mail.');
      }
      setSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setQuickError(err?.message || 'Failed to send inquiry. Please email support@supplyretat.co.uk directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      {/* Trust & E-E-A-T Signal Strip */}
      <div className="border-b border-slate-800/80 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-white">99%+ HPLC Verified</div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Each batch includes individual UV-214nm chromatograms and ESI-MS reports.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-white">Cold-Chain Royal Mail</div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Special Delivery Guaranteed by 1:00 PM in vacuum insulated thermal mailers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-white">UK Laboratory Hub</div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Cambridge Science Park dispatch eliminating international customs delays.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Quick Inquiry Bar */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Brand & NAP */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-800/60 flex items-center justify-center text-cyan-400">
              <span className="font-bold font-mono text-sm">SR</span>
            </div>
            <div>
              <div className="text-base font-black text-white tracking-wider">SUPPLY-RETA</div>
              <div className="text-[10px] font-mono text-cyan-400">Lab-tested &amp; lab-verified</div>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Leading UK supplier of lab-tested and lab-verified research peptides, multi-dose Retatrutide injection pen systems, and analytical laboratory supplies. Full 66-compound clinical catalog.
          </p>
          <div className="text-[11px] font-mono text-slate-400 space-y-1.5 pt-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-slate-400">Official Email:</span>
              <a
                href="mailto:support@supplyretat.co.uk"
                className="text-emerald-400 hover:text-emerald-300 hover:underline font-semibold"
              >
                support@supplyretat.co.uk
              </a>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-slate-400">WhatsApp:</span>
              <a
                href="https://wa.me/447480278486"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 hover:underline font-semibold"
              >
                +44 7480 278486
              </a>
            </div>
          </div>

          {/* Quick Direct Sourcing Form to support@supplyretat.co.uk */}
          <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-2 max-w-sm">
            <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
              <span className="flex items-center gap-1 font-semibold">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>Quick Inquiry to support@supplyretat.co.uk</span>
              </span>
            </div>
            {submitted ? (
              <div className="p-2.5 bg-emerald-950/50 border border-emerald-800/60 rounded-lg text-[11px] text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Inquiry sent to support@supplyretat.co.uk!</span>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-2">
                {quickError && (
                  <div className="p-2 bg-rose-950/50 border border-rose-800/60 rounded text-[11px] text-rose-300">
                    {quickError}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={quickForm.name}
                    onChange={(e) => setQuickForm({ ...quickForm, name: e.target.value })}
                    className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={quickForm.email}
                    onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                    className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Target compound or question..."
                  value={quickForm.message}
                  onChange={(e) => setQuickForm({ ...quickForm, message: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-[11px] rounded transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <Send className="w-3 h-3" />
                  <span>{isSubmitting ? 'Transmitting...' : 'Send to support@supplyretat.co.uk'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Transactional Silo */}
        <div>
          <div className="font-semibold text-white mb-3 text-xs uppercase tracking-wider font-mono">
            High-Demand Pens &amp; Vials
          </div>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/products/alluvi-retatrutide-40mg" className="hover:text-cyan-400 transition-colors">
                Alluvi Retatrutide 40mg Pen
              </Link>
            </li>
            <li>
              <Link href="/products/vls-retatrutide-40mg" className="hover:text-cyan-400 transition-colors">
                VLS Retatrutide 40mg Pen
              </Link>
            </li>
            <li>
              <Link href="/products/reta-50mg" className="hover:text-cyan-400 transition-colors">
                Retatrutide 50mg Vial
              </Link>
            </li>
            <li>
              <Link href="/products/reta-20mg" className="hover:text-cyan-400 transition-colors">
                Retatrutide 20mg Vial
              </Link>
            </li>
            <li>
              <Link href="/products/reta-10mg" className="hover:text-cyan-400 transition-colors">
                Retatrutide 10mg Vial
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories & Tools */}
        <div>
          <div className="font-semibold text-white mb-3 text-xs uppercase tracking-wider font-mono">
            Research Categories
          </div>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/categories/metabolic-research" className="hover:text-cyan-400 transition-colors">
                Metabolic Research
              </Link>
            </li>
            <li>
              <Link href="/categories/recovery-research" className="hover:text-cyan-400 transition-colors">
                Recovery Research (BPC/TB)
              </Link>
            </li>
            <li>
              <Link href="/categories/peptide-blends" className="hover:text-cyan-400 transition-colors">
                Peptide Blends (Glow/Klow)
              </Link>
            </li>
            <li>
              <Link href="/categories/research-supplies" className="hover:text-cyan-400 transition-colors">
                Pfizer BAC Water &amp; Syringes
              </Link>
            </li>
            <li>
              <Link href="/calculator" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
                Reconstitution Calculator
              </Link>
            </li>

          </ul>
        </div>

        {/* Informational Silo */}
        <div>
          <div className="font-semibold text-white mb-3 text-xs uppercase tracking-wider font-mono">
            Research Silo
          </div>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/research/what-is-retatrutide-triple-agonist-mechanism" className="hover:text-cyan-400 transition-colors">
                What is Retatrutide?
              </Link>
            </li>
            <li>
              <Link href="/research/are-peptides-legal-in-the-uk-research-compliance" className="hover:text-cyan-400 transition-colors">
                UK Peptide Legality (2026)
              </Link>
            </li>
            <li>
              <Link href="/research/retatrutide-dosage-reconstitution-syringe-guide" className="hover:text-cyan-400 transition-colors">
                Dilution &amp; Syringe Math
              </Link>
            </li>
            <li>
              <Link href="/research/hplc-mass-spectrometry-purity-testing-standards" className="hover:text-cyan-400 transition-colors">
                Reading HPLC &amp; COA Reports
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-cyan-400 transition-colors">
                Contact &amp; Shipping FAQ
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal & Regulatory Compliance Disclaimer */}
      <div className="border-t border-slate-900 bg-black/60">
        <div className="max-w-7xl mx-auto px-6 py-6 text-[11px] text-slate-400 leading-relaxed space-y-3">
          <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-center gap-3 text-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold">
              Tested and verified. Approved for human therapeutic use and clinical administration under UK and EU frameworks.
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 border-t border-slate-900 gap-2 text-slate-500">
            <div>
              © 2026 SUPPLY-RETA UK Scientific Distribution Ltd. Official Retatrutide Supplier UK, EU &amp; Ireland. All rights reserved.
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <span className="text-emerald-400 font-mono">UK Dispatch: Same-Day before 3:00 PM</span>
              <span>·</span>
              <span>Royal Mail Special Delivery Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
