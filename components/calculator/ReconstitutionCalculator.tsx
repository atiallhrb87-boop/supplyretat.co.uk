'use client';

import React, { useState, useMemo } from 'react';
import { Calculator, Copy, Check, FlaskConical, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import Link from 'next/link';

interface SyringeConfig {
  id: 'u100' | 'u50' | 'u30';
  name: string;
  totalUnits: number;
  totalVolumeMl: number;
  unitsPerMl: number;
  stepUnits: number;
}

const SYRINGES: Record<string, SyringeConfig> = {
  u100: { id: 'u100', name: 'U-100 Insulin (1.0 mL)', totalUnits: 100, totalVolumeMl: 1.0, unitsPerMl: 100, stepUnits: 10 },
  u50: { id: 'u50', name: 'U-50 Insulin (0.5 mL)', totalUnits: 50, totalVolumeMl: 0.5, unitsPerMl: 100, stepUnits: 5 },
  u30: { id: 'u30', name: 'U-30 Pediatric (0.3 mL)', totalUnits: 30, totalVolumeMl: 0.3, unitsPerMl: 100, stepUnits: 5 },
};

export default function ReconstitutionCalculator({
  initialPeptideMg = 40,
  initialWaterMl = 2.0,
  initialDoseMg = 2.0,
}: {
  initialPeptideMg?: number;
  initialWaterMl?: number;
  initialDoseMg?: number;
}) {
  const [peptideMg, setPeptideMg] = useState<number>(initialPeptideMg);
  const [waterMl, setWaterMl] = useState<number>(initialWaterMl);
  const [targetDoseMg, setTargetDoseMg] = useState<number>(initialDoseMg);
  const [selectedSyringe, setSelectedSyringe] = useState<'u100' | 'u50' | 'u30'>('u100');
  const [copied, setCopied] = useState<boolean>(false);

  // Calculations
  const calculations = useMemo(() => {
    const validPeptide = Math.max(0.1, peptideMg);
    const validWater = Math.max(0.1, waterMl);
    const validDose = Math.max(0.01, targetDoseMg);

    // Concentration in mg/ml
    const concentrationMgPerMl = validPeptide / validWater;
    const concentrationMcgPerMl = concentrationMgPerMl * 1000;

    // Volume required for target dose
    const volumeNeededMl = validDose / concentrationMgPerMl;

    // Syringe units
    const syringe = SYRINGES[selectedSyringe];
    const unitsToDraw = volumeNeededMl * syringe.unitsPerMl;
    const totalDosesInVial = Math.floor(validPeptide / validDose);

    // Is it overflowing syringe capacity?
    const isExceedingCapacity = volumeNeededMl > syringe.totalVolumeMl;

    return {
      concentrationMgPerMl: Number(concentrationMgPerMl.toFixed(2)),
      concentrationMcgPerMl: Number(concentrationMcgPerMl.toFixed(0)),
      volumeNeededMl: Number(volumeNeededMl.toFixed(4)),
      unitsToDraw: Number(unitsToDraw.toFixed(1)),
      totalDosesInVial,
      isExceedingCapacity,
      syringe,
    };
  }, [peptideMg, waterMl, targetDoseMg, selectedSyringe]);

  const [isEmailingProtocol, setIsEmailingProtocol] = useState(false);
  const [protocolEmailed, setProtocolEmailed] = useState(false);

  const handleCopyProtocol = () => {
    const note = `[SUPPLY-RETA LAB PROTOCOL - RECONSTITUTION RECORD]
Compound Vial Mass: ${peptideMg} mg
Bacteriostatic Water Added: ${waterMl} mL
Calculated Concentration: ${calculations.concentrationMgPerMl} mg/mL (${calculations.concentrationMcgPerMl} mcg/mL)
Desired Research Dose: ${targetDoseMg} mg
Selected Syringe: ${calculations.syringe.name}
Volume to Draw: ${calculations.volumeNeededMl} mL
Syringe Draw Mark: ${calculations.unitsToDraw} Units
Yield: ~${calculations.totalDosesInVial} research aliquots
Storage: 2°C to 8°C. Do not freeze once reconstituted.
Log: support@supplyretat.co.uk`;

    navigator.clipboard.writeText(note);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleEmailProtocol = async () => {
    setIsEmailingProtocol(true);
    try {
      const res = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'calculator',
          name: 'Lead Investigator',
          email: 'lab.inquiry@research-unit.ac.uk',
          subject: `[Lab Protocol Calculation] Retatrutide ${peptideMg}mg Vial Reconstitution`,
          compoundInterest: `Retatrutide ${peptideMg}mg`,
          message: `Reconstitution protocol logged:\nVial Mass: ${peptideMg}mg\nBAC Water: ${waterMl}mL\nTarget Dose: ${targetDoseMg}mg\nSyringe: ${calculations.syringe.name} -> Draw ${calculations.unitsToDraw} Units (${calculations.volumeNeededMl}mL)`,
          metadata: {
            vialMassMg: peptideMg,
            bacWaterMl: waterMl,
            concentrationMgPerMl: calculations.concentrationMgPerMl,
            targetDoseMg: targetDoseMg,
            syringeType: calculations.syringe.name,
            unitsToDraw: calculations.unitsToDraw,
            volumeToDrawMl: calculations.volumeNeededMl,
            yieldDoses: calculations.totalDosesInVial,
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
        console.error('Protocol email failed:', data.error);
        return;
      }
      setProtocolEmailed(true);
      setTimeout(() => setProtocolEmailed(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsEmailingProtocol(false);
    }
  };

  // SVG dimensions for syringe visualization
  const maxUnits = calculations.syringe.totalUnits;
  const fillPercentage = Math.min(100, Math.max(0, (calculations.unitsToDraw / maxUnits) * 100));

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6 lg:p-8 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
            <Calculator className="w-4 h-4" />
            <span>Biochemical Dilution & Reconstitution Engine</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Interactive Peptide & Retatrutide Syringe Calculator
          </h3>
          <p className="text-sm text-slate-400 mt-0.5">
            Calculate precise liquid concentration, dilution volumes, and exact tick mark units on insulin syringes.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyProtocol}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 rounded-lg border border-slate-700 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy SOP</span>
              </>
            )}
          </button>

          <button
            onClick={handleEmailProtocol}
            disabled={isEmailingProtocol}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:text-white bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800/80 rounded-lg transition-colors disabled:opacity-50"
            title="Transmit this protocol calculation directly to support@supplyretat.co.uk"
          >
            {protocolEmailed ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Sent to Inbox!</span>
              </>
            ) : (
              <>
                <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isEmailingProtocol ? 'Transmitting...' : 'Email to Lab Inbox'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        {/* Left Column: Interactive Inputs */}
        <div className="lg:col-span-6 space-y-6">
          {/* 1. Peptide Mass */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-slate-300">
                1. Total Peptide Mass in Vial (mg)
              </label>
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                {peptideMg} mg
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2 mb-2">
              {[5, 10, 20, 40, 50].map((mg) => (
                <button
                  key={mg}
                  type="button"
                  onClick={() => setPeptideMg(mg)}
                  className={`py-1.5 text-xs font-mono font-medium rounded border transition-colors ${
                    peptideMg === mg
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700/60 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {mg}mg
                </button>
              ))}
            </div>
            <input
              type="range"
              min="1"
              max="100"
              step="1"
              value={peptideMg}
              onChange={(e) => setPeptideMg(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* 2. Bacteriostatic Water Added */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-slate-300">
                2. Bacteriostatic Water Added (mL)
              </label>
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                {waterMl.toFixed(1)} mL
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-2">
              {[1.0, 2.0, 2.5, 3.0].map((ml) => (
                <button
                  key={ml}
                  type="button"
                  onClick={() => setWaterMl(ml)}
                  className={`py-1.5 text-xs font-mono font-medium rounded border transition-colors ${
                    waterMl === ml
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700/60 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {ml.toFixed(1)}mL
                </button>
              ))}
            </div>
            <input
              type="range"
              min="0.5"
              max="5.0"
              step="0.1"
              value={waterMl}
              onChange={(e) => setWaterMl(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* 3. Desired Dose */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-slate-300">
                3. Desired Research Dose (mg)
              </label>
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                {targetDoseMg} mg ({Math.round(targetDoseMg * 1000)} mcg)
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-2">
              {[0.5, 1.0, 2.0, 4.0].map((dose) => (
                <button
                  key={dose}
                  type="button"
                  onClick={() => setTargetDoseMg(dose)}
                  className={`py-1.5 text-xs font-mono font-medium rounded border transition-colors ${
                    targetDoseMg === dose
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700/60 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {dose}mg
                </button>
              ))}
            </div>
            <input
              type="range"
              min="0.1"
              max="10.0"
              step="0.1"
              value={targetDoseMg}
              onChange={(e) => setTargetDoseMg(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* 4. Syringe Selection */}
          <div>
            <label className="text-xs font-medium text-slate-300 block mb-2">
              4. Syringe Type & Barrel Size
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['u100', 'u50', 'u30'] as const).map((key) => {
                const s = SYRINGES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedSyringe(key)}
                    className={`p-2.5 text-left rounded-lg border transition-all ${
                      selectedSyringe === key
                        ? 'bg-cyan-950/40 border-cyan-500/60 text-white shadow-sm'
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold">{s.name.split(' ')[0]}</div>
                    <div className="text-[11px] text-slate-400">{s.totalVolumeMl} mL ({s.totalUnits}u)</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Calculations & Interactive Visual Syringe */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-800/60 border border-slate-700/80 rounded-xl">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Concentration
              </span>
              <div className="text-2xl font-bold font-mono text-white tabular-nums">
                {calculations.concentrationMgPerMl}{' '}
                <span className="text-xs font-normal text-slate-400">mg/mL</span>
              </div>
              <div className="text-xs text-slate-400 font-mono mt-0.5">
                {calculations.concentrationMcgPerMl} mcg/mL
              </div>
            </div>

            <div className="p-4 bg-cyan-950/30 border border-cyan-800/40 rounded-xl">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 block mb-1">
                Draw Target
              </span>
              <div className="text-2xl font-bold font-mono text-cyan-300 tabular-nums">
                {calculations.unitsToDraw}{' '}
                <span className="text-xs font-normal text-cyan-400">Units</span>
              </div>
              <div className="text-xs text-cyan-300/70 font-mono mt-0.5">
                Volume: {calculations.volumeNeededMl} mL
              </div>
            </div>
          </div>

          {/* Syringe Visualizer */}
          <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-xl">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
                Live Syringe Fluid Level
              </span>
              <span className="font-mono text-cyan-400">
                {calculations.unitsToDraw} of {calculations.syringe.totalUnits} Units ({fillPercentage.toFixed(1)}%)
              </span>
            </div>

            {calculations.isExceedingCapacity ? (
              <div className="p-3 bg-rose-950/40 border border-rose-800/60 rounded-lg text-rose-300 text-xs">
                Warning: The required volume ({calculations.volumeNeededMl} mL) exceeds the capacity of this {calculations.syringe.totalVolumeMl} mL syringe. Switch to a U-100 syringe or decrease BAC water volume.
              </div>
            ) : (
              <div className="relative pt-4 pb-2">
                {/* Syringe Body Container */}
                <div className="h-12 w-full bg-slate-900 border-2 border-slate-700 rounded-r-lg relative overflow-hidden flex items-center">
                  {/* Graduations / Tick Marks */}
                  <div className="absolute inset-0 flex justify-between px-3 pointer-events-none z-10">
                    {Array.from({ length: 11 }).map((_, i) => {
                      const unitVal = Math.round((i / 10) * calculations.syringe.totalUnits);
                      return (
                        <div key={i} className="flex flex-col items-center justify-between h-full py-1">
                          <div className="w-[1px] h-2 bg-slate-500" />
                          <span className="text-[9px] font-mono text-slate-400 select-none">
                            {unitVal}
                          </span>
                          <div className="w-[1px] h-2 bg-slate-500" />
                        </div>
                      );
                    })}
                  </div>

                  {/* Liquid fill */}
                  <div
                    className="h-full bg-gradient-to-r from-cyan-600/70 to-teal-400/80 transition-all duration-300 border-r-2 border-cyan-300 relative shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                    style={{ width: `${fillPercentage}%` }}
                  >
                    {/* Meniscus glow line */}
                    <div className="absolute top-0 right-0 bottom-0 w-1 bg-white/90" />
                  </div>
                </div>

                {/* Subtext */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 font-mono">
                  <span>0 Units</span>
                  <span className="text-cyan-400 font-semibold">
                    ← Plunger Target: {calculations.unitsToDraw} Units
                  </span>
                  <span>{calculations.syringe.totalUnits} Units</span>
                </div>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Vial Capacity: <strong>~{calculations.totalDosesInVial} doses</strong>
              </span>
              <span className="text-[11px] font-mono">
                Store at 2°C–8°C for up to 28 days
              </span>
            </div>
          </div>

          {/* Quick Action Link to Consumables */}
          <div className="p-3 bg-slate-800/40 border border-slate-700/60 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-slate-300">
                Need USP Reconstitution Water or U-100 syringes?
              </span>
            </div>
            <Link
              href="/products/pfizer-bac-30ml"
              className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 shrink-0"
            >
              <span>View Reagents</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
