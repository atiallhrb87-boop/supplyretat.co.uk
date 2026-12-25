'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Truck, ShieldCheck, CheckCircle2, Clock, Send } from 'lucide-react';

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [deliveredDetails, setDeliveredDetails] = useState<any>(null);
  const [form, setForm] = useState({
    name: '',
    institution: '',
    email: '',
    phone: '',
    compoundInterest: 'Retatrutide 40mg Multi-Dose Pens',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          name: form.name,
          institution: form.institution,
          email: form.email,
          phone: form.phone,
          compoundInterest: form.compoundInterest,
          message: form.message,
          metadata: {
            sourcePage: '/contact',
            inquiryCompound: form.compoundInterest,
            institutionAffiliation: form.institution,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.emailSent) {
        throw new Error(data.error || 'Failed to transmit inquiry via Zoho Mail.');
      }

      setDeliveredDetails(data);
      setSubmitted(true);

      // Dispatch instant custom event to update in-app Zoho mailbox and show toast
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('supplyretat-new-email', {
            detail: { message: data.message },
          })
        );
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Transmission failed. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left: Laboratory Logistics & Cold Chain Guarantee */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Truck className="w-5 h-5 text-cyan-400" />
            UK Domestic Cold-Chain Distribution
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            All shipments originate domestically from our Cambridge Science Park distribution hub, bypassing customs holds and regulatory transit delays.
          </p>

          <div className="space-y-3 pt-2 text-xs">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <Clock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Royal Mail Special Delivery 1:00 PM</strong>
                <span className="text-slate-400 text-[11px]">Guaranteed next-business-day delivery with live GPS tracking.</span>
              </div>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Vacuum Thermal Insulated Packaging</strong>
                <span className="text-slate-400 text-[11px]">Sub-zero cold gel pods keep peptide temperature at 2°C–8°C.</span>
              </div>
            </div>
          </div>
        </div>

        {/* NAP Contact Information */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
            Laboratory Headquarters
          </h3>
          <div className="space-y-3 text-xs text-slate-300 font-mono">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                Unit 14, Cambridge Science Park, Milton Road, Cambridge CB4 0FW, United Kingdom
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
              <a
                href="https://wa.me/447480278486"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                +44 7480 278486 (WhatsApp Support)
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
              <div className="text-emerald-400 font-semibold">support@supplyretat.co.uk</div>
            </div>
          </div>
          <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-800">
            Operating Hours: Mon–Fri, 08:00 – 18:00 GMT. Same-day dispatch cutoff: 15:00 GMT.
          </div>
        </div>
      </div>

      {/* Right: Direct Inquiry Form */}
      <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">Inquiry Transmitted &amp; Received Instantly</h3>
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl max-w-md mx-auto text-xs text-left space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
                <span>DESTINATION ZOHO MAIL:</span>
                <span className="text-emerald-400 font-bold">support@supplyretat.co.uk</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
                <span>IN-APP STATUS:</span>
                <span className="text-cyan-400 font-semibold">Received in Live Mailbox</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
                <span>RESEARCH SENDER:</span>
                <span className="text-white">{form.name}</span>
              </div>
            </div>
            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{form.name}</strong>. Your message has been sent to <strong>support@supplyretat.co.uk</strong>. A scientific sourcing specialist from Cambridge will respond to <strong>{form.email}</strong> promptly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    institution: '',
                    email: '',
                    phone: '',
                    compoundInterest: 'Retatrutide 40mg Multi-Dose Pens',
                    message: '',
                  });
                }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition-colors inline-block"
              >
                Submit Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Laboratory Requisition & Sourcing Inquiry
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Submit custom batch inquiries, institutional bulk orders, or analytical document requests.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-slate-300 mb-1 font-medium">Principal Investigator Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Marcus Vance"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-medium">Research Institution / Lab *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cambridge Biomedical Campus"
                  value={form.institution}
                  onChange={(e) => setForm({ ...form, institution: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 mb-1 font-medium">Institutional Email *</label>
                <input
                  type="email"
                  required
                  placeholder="m.vance@cambridge-research.ac.uk"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-medium">Telephone Number</label>
                <input
                  type="tel"
                  placeholder="+44 7911 123456"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 mb-1 font-medium">Primary Compound or Pen System of Interest</label>
              <select
                value={form.compoundInterest}
                onChange={(e) => setForm({ ...form, compoundInterest: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
              >
                <option value="Retatrutide 40mg Multi-Dose Pens">Retatrutide 40mg Multi-Dose Pens (Alluvi / VLS)</option>
                <option value="Retatrutide 50mg Lyophilized Vials">Retatrutide 50mg / 20mg / 10mg Lyophilized Vials</option>
                <option value="BPC-157 / TB-500 Dual Blend">BPC-157 & TB-500 Dual Peptide Blends</option>
                <option value="Semaglutide & Tirzepatide Incretins">Semaglutide & Tirzepatide Research Incretins</option>
                <option value="Institutional Cohort Sourcing">Bulk Institutional Cohort Sourcing (10+ Units)</option>
                <option value="Custom Chemical Synthesis">Custom Peptide Synthesis & Mass Spectrometry</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 mb-1 font-medium">Inquiry Details or Delivery Specifications *</label>
              <textarea
                required
                rows={4}
                placeholder="Specify target batch volume, desired delivery date, or requested HPLC verification documentation..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-800 text-rose-300 text-xs">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-6 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Send className={`w-4 h-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
              <span>
                {isSubmitting
                  ? 'Transmitting to support@supplyretat.co.uk...'
                  : 'Transmit to support@supplyretat.co.uk'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
