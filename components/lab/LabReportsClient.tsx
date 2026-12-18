'use client';

import React, { useState } from 'react';
import { Search, FileCheck, CheckCircle2, ShieldCheck, Award, Download } from 'lucide-react';
import { Product } from '@/lib/types';
import CoaModal from '../hplc/CoaModal';

export default function LabReportsClient({ products }: { products: Product[] }) {
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.batchId.toLowerCase().includes(q) ||
      p.casNumber.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* 3 Pillars of Analytical Rigor */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Reverse-Phase HPLC Purity</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Dual-column gradient acetonitrile chromatography at UV 214nm ensures absence of peptide truncations, guaranteeing &gt;99.2% net purity.
          </p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">ESI-MS Identity Confirmation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            High-resolution electrospray ionization mass spectrometry matches observed m/z ion ratios against theoretical monoisotopic molecular weights.
          </p>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Endotoxin Assay (LAL Test)</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Chromogenic Limulus Amebocyte Lysate (LAL) testing guarantees endotoxin levels &lt; 0.01 EU/mg, safe for sensitive in-vitro cell assays.
          </p>
        </div>
      </div>

      {/* Batch Certificate Registry */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">Verified Batch COA Registry</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any laboratory batch to inspect full chromatography peak graphs and testing parameters.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by batch, compound, or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Table */}
        <div className="border border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono bg-slate-950/60">
                <th className="py-3 px-4 font-normal">Compound Name</th>
                <th className="py-3 px-4 font-normal">Batch Identifier</th>
                <th className="py-3 px-4 font-normal">HPLC Purity</th>
                <th className="py-3 px-4 font-normal">Testing Date</th>
                <th className="py-3 px-4 font-normal text-right">Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono">
              {filtered.slice(0, 25).map((p) => (
                <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-medium text-white truncate max-w-xs">
                    {p.name}
                  </td>
                  <td className="py-3 px-4 text-cyan-400 font-semibold">{p.batchId}</td>
                  <td className="py-3 px-4 text-emerald-400 font-bold tabular-nums">
                    {p.purityPercent}% HPLC
                  </td>
                  <td className="py-3 px-4 text-slate-400">{p.hplcReport.analysisDate}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedProduct(p)}
                      className="px-2.5 py-1 bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-800/60 rounded-md text-[11px] font-sans font-medium transition-colors inline-flex items-center gap-1.5"
                    >
                      <FileCheck className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Inspect COA</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedProduct && (
        <CoaModal
          product={selectedProduct}
          isOpen={Boolean(selectedProduct)}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
