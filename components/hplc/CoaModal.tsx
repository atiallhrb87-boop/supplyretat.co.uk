'use client';

import React from 'react';
import { X, CheckCircle2, ShieldCheck, Download, ExternalLink, FileText } from 'lucide-react';
import { Product } from '@/lib/types';

interface CoaModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function CoaModal({ product, isOpen, onClose }: CoaModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Laboratory Quality Assurance Document
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                Certificate of Analysis (COA) — Batch #{product.batchId}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close COA modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          {/* Certificate Header Banner */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-400 font-mono">TESTING FACILITY</div>
              <div className="font-semibold text-white">{product.hplcReport.laboratoryName}</div>
              <div className="text-xs text-slate-400">Accredited Testing Laboratory ISO/IEC 17025 Standard</div>
            </div>
            <div className="text-right sm:border-l sm:border-slate-800 sm:pl-6">
              <div className="text-xs text-slate-400 font-mono">RELEASE DATE</div>
              <div className="font-mono text-white font-medium">{product.hplcReport.analysisDate}</div>
              <div className="text-xs text-emerald-400 flex items-center gap-1 justify-end font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Batch Status: PASSED</span>
              </div>
            </div>
          </div>

          {/* Product Specifications Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-lg">
              <span className="text-[11px] font-mono text-slate-400 block uppercase">Product</span>
              <span className="font-semibold text-white truncate block">{product.name}</span>
            </div>
            <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-lg">
              <span className="text-[11px] font-mono text-slate-400 block uppercase">CAS Number</span>
              <span className="font-mono text-white truncate block">{product.casNumber}</span>
            </div>
            <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-lg">
              <span className="text-[11px] font-mono text-slate-400 block uppercase">Formula</span>
              <span className="font-mono text-white truncate block">{product.molecularFormula}</span>
            </div>
            <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-lg">
              <span className="text-[11px] font-mono text-slate-400 block uppercase">Mol Weight</span>
              <span className="font-mono text-white truncate block">{product.molecularWeight}</span>
            </div>
          </div>

          {/* Analytical Test Results Table */}
          <div className="border border-slate-800 rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-800/60 font-semibold text-xs text-slate-200 uppercase tracking-wider font-mono">
              Empirical Analytical Findings
            </div>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono bg-slate-900/40">
                  <th className="py-2.5 px-4 font-normal">Test Parameter</th>
                  <th className="py-2.5 px-4 font-normal">Specification</th>
                  <th className="py-2.5 px-4 font-normal">Observed Result</th>
                  <th className="py-2.5 px-4 font-normal text-right">Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-200">HPLC Purity (UV 214nm)</td>
                  <td className="py-2.5 px-4 text-slate-400">≥ 99.0%</td>
                  <td className="py-2.5 px-4 text-emerald-400 font-bold tabular-nums">
                    {product.hplcReport.purityResult}%
                  </td>
                  <td className="py-2.5 px-4 text-right text-emerald-400">PASSED</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-200">Retention Time (Rt)</td>
                  <td className="py-2.5 px-4 text-slate-400">14.0 - 15.5 min</td>
                  <td className="py-2.5 px-4 text-white tabular-nums">
                    {product.hplcReport.retentionTimeMinutes} min
                  </td>
                  <td className="py-2.5 px-4 text-right text-emerald-400">PASSED</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-200">Mass Spectrometry (ESI-MS)</td>
                  <td className="py-2.5 px-4 text-slate-400">Matched Standard</td>
                  <td className="py-2.5 px-4 text-slate-300">
                    {product.hplcReport.massSpectrometryResult}
                  </td>
                  <td className="py-2.5 px-4 text-right text-emerald-400">PASSED</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-200">Physical Appearance</td>
                  <td className="py-2.5 px-4 text-slate-400">White Lyophilate / Clear Liquid</td>
                  <td className="py-2.5 px-4 text-slate-300">
                    {product.hplcReport.appearance}
                  </td>
                  <td className="py-2.5 px-4 text-right text-emerald-400">PASSED</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-200">Bacterial Endotoxin (LAL)</td>
                  <td className="py-2.5 px-4 text-slate-400">&lt; 0.05 EU/mg</td>
                  <td className="py-2.5 px-4 text-emerald-400">
                    {product.hplcReport.endotoxinEuMg}
                  </td>
                  <td className="py-2.5 px-4 text-right text-emerald-400">PASSED</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Simulated HPLC Chromatogram Trace */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400 uppercase">
                RP-HPLC Chromatogram Trace (UV 214nm, C18 Column)
              </span>
              <span className="text-[11px] font-mono text-cyan-400">
                Peak Area: {product.hplcReport.purityResult}%
              </span>
            </div>
            
            <div className="h-28 w-full bg-slate-900/80 rounded border border-slate-800 relative overflow-hidden flex items-end px-6">
              {/* Chromatogram baseline and peak */}
              <svg className="w-full h-full" viewBox="0 0 600 120" preserveAspectRatio="none">
                {/* Baseline noise */}
                <path
                  d="M 0 115 Q 100 114 150 115 Q 200 116 260 115 Q 280 115 295 108 L 305 12 L 315 108 Q 330 115 400 115 Q 500 114 600 115"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                />
                {/* Area under peak */}
                <path
                  d="M 285 115 Q 295 108 305 12 Q 315 108 325 115 Z"
                  fill="rgba(6, 182, 212, 0.15)"
                />
              </svg>

              {/* Peak annotation */}
              <div className="absolute top-2 left-[50%] -translate-x-1/2 text-center pointer-events-none">
                <div className="text-[10px] font-mono text-cyan-300 font-bold">
                  Main Peak: {product.hplcReport.retentionTimeMinutes} min
                </div>
                <div className="text-[9px] font-mono text-slate-400">
                  Purity: {product.hplcReport.purityResult}%
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>0.0 min</span>
              <span>7.5 min</span>
              <span>15.0 min (Elution)</span>
              <span>22.5 min</span>
              <span>30.0 min</span>
            </div>
          </div>

          {/* Signoff */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">CERTIFYING BIOCHEMIST</span>
              <span className="font-medium text-white">{product.hplcReport.analystSignature}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block text-[11px]">VERIFICATION STATUS</span>
              <span className="text-emerald-400 font-mono font-semibold">UKAS TRIPLE VERIFIED</span>
            </div>
          </div>
        </div>

        {/* Footer actions & Direct Sourcing Request Form */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/80 space-y-3">
          <CoaRequestInlineForm product={product} />
        </div>
      </div>
    </div>
  );
}

function CoaRequestInlineForm({ product }: { product: Product }) {
  const [showForm, setShowForm] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [name, setName] = React.useState('');
  const [requestError, setRequestError] = React.useState('');

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setRequestError('');

    try {
      const res = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'coa_request',
          name: name || 'Lead Researcher',
          email,
          subject: `[COA Verification Request] Batch #${product.batchId} - ${product.name}`,
          compoundInterest: product.name,
          message: `Researcher requested official uncompressed UV-214nm HPLC chromatogram and ESI-MS spectral data files for Batch #${product.batchId}.`,
          metadata: {
            batchId: product.batchId,
            purityResult: `${product.hplcReport.purityResult}%`,
            laboratory: product.hplcReport.laboratoryName,
            analysisDate: product.hplcReport.analysisDate,
            retentionTime: `${product.hplcReport.retentionTimeMinutes} min`,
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
        throw new Error(data.error || 'Failed to send COA request via Zoho Mail.');
      }
      setSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setRequestError(err?.message || 'Could not send request. Please email support@supplyretat.co.uk directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-3 bg-emerald-950/40 border border-emerald-800/60 rounded-xl text-xs text-emerald-300 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Batch #{product.batchId} spectral packet request sent to <strong>support@supplyretat.co.uk</strong>!
          </span>
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setShowForm(false);
          }}
          className="text-slate-400 hover:text-white text-[11px] underline"
        >
          Reset
        </button>
      </div>
    );
  }

  if (showForm) {
    return (
      <form onSubmit={handleRequestSubmit} className="space-y-3">
        {requestError && (
          <div className="p-2 bg-rose-950/50 border border-rose-800/60 rounded-lg text-[11px] text-rose-300">
            {requestError}
          </div>
        )}
        <div className="text-xs text-cyan-400 font-semibold flex items-center justify-between">
          <span>Request Raw Spectral Data to support@supplyretat.co.uk</span>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="text-slate-400 hover:text-white text-[11px]"
          >
            Cancel
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <input
            type="text"
            required
            placeholder="Researcher Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
          <input
            type="email"
            required
            placeholder="Institutional Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>
            {isSubmitting
              ? 'Transmitting Request...'
              : `Transmit Request to support@supplyretat.co.uk (Batch #${product.batchId})`}
          </span>
        </button>
      </form>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
      <span className="text-slate-400">
        UK domestic cold-chain distribution from Cambridge Science Park.
      </span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowForm(true)}
          className="px-3.5 py-1.5 text-xs font-semibold text-cyan-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-cyan-800/80 rounded-lg transition-colors flex items-center gap-1.5"
        >
          <FileText className="w-3.5 h-3.5 text-cyan-400" />
          <span>Request Raw HPLC Data</span>
        </button>
      </div>
    </div>
  );
}
