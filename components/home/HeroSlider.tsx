'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  FlaskConical,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Pause,
  Play,
  FileCheck,
  Award,
  Sparkles
} from 'lucide-react';

export interface RevolutionSlide {
  id: string;
  image: string;
  alt: string;
  kicker: string;
  headline: string;
  headlineHighlight: string;
  subheading: string;
  batchTag: string;
  purityBadge: string;
  specs: { label: string; value: string }[];
  primaryCta: { label: string; url: string };
  secondaryCta: { label: string; url: string };
}

export const REVOLUTION_SLIDES: RevolutionSlide[] = [
  {
    id: 'slide-1',
    image: '/assets/aistudio/retat_hero_1_9051c587.jpg',
    alt: 'Buy Retatrutide UK - Alluvi 40mg Triple-Agonist Multi-Dose Injectable Pen System',
    kicker: 'BUY RETATRUTIDE UK • DOMESTIC LAB SOURCING',
    headline: 'Buy Retatrutide UK',
    headlineHighlight: 'Multi-Dose Pens & Vials',
    subheading:
      'Buy Retatrutide in the UK with guaranteed 99.4%+ HPLC purity from SUPPLY-RETA. Sourced for advanced biomedical research, our verified inventory features Alluvi 40mg multi-dose injection pens, pre-filled dual cartridges, and high-vacuum lyophilized peptide vials (10mg, 20mg, 40mg, and 50mg). Every batch undergoes rigorous reverse-phase HPLC and triple-quadrupole mass spectrometry testing to ensure exact molecular weight and zero truncated sequences. All orders are packed in temperature-controlled thermal mailers and dispatched same-day via Royal Mail Special Delivery Guaranteed by 1:00 PM across the UK, eliminating international customs delays. Certified batch COA lab reports and reconstitution protocols included with every research laboratory order.',
    batchTag: 'BATCH #ALV-40-2026A',
    purityBadge: '99.4% HPLC Verified',
    specs: [
      { label: 'PRIMARY KEYWORD', value: 'Buy Retatrutide UK' },
      { label: 'PURITY ASSAY', value: '≥ 99.4% Reverse-Phase' },
      { label: 'UK DISPATCH', value: 'Royal Mail 1PM Tracked' },
      { label: 'TEMPERATURE', value: '2°C - 8°C Cold-Chain' },
    ],
    primaryCta: {
      label: 'Buy Retatrutide 40mg Pen (£124.95)',
      url: '/products/alluvi-retatrutide-40mg',
    },
    secondaryCta: {
      label: 'Inspect HPLC Lab Quality',
      url: '/lab-quality',
    },
  },
  {
    id: 'slide-2',
    image: '/assets/aistudio/retat_hero_2_a5245d16.jpg',
    alt: 'Buy Retatrutide 24mg UK - Albion Science Labs Lyophilized Powder Research Vial',
    kicker: 'BUY RETATRUTIDE UK • 24MG RESEARCH VIALS',
    headline: 'Buy Retatrutide 24mg UK',
    headlineHighlight: 'Pure Lyophilized Powder',
    subheading:
      'Buy Retatrutide 24mg vials in the UK hermetically vacuum-sealed under an inert nitrogen atmosphere. Verified firm microcrystalline white cake with uncompromised tertiary structure, rapid reconstitution in bacteriostatic solvent under 20 seconds, and zero chemical degradation across all batches.',
    batchTag: 'BATCH #ASL-RETA-24A',
    purityBadge: '99.5% HPLC / MS Tested',
    specs: [
      { label: 'NET MASS', value: '24mg Active Peptide' },
      { label: 'VACUUM SNAP', value: 'Instant Negative Pressure' },
      { label: 'MONOISOTOPIC MW', value: '4731.33 g/mol' },
      { label: 'SOLUBILITY', value: '100% Optical Clarity' },
    ],
    primaryCta: {
      label: 'Buy Retatrutide 24mg Vial',
      url: '/products/reta-20mg',
    },
    secondaryCta: {
      label: 'Reconstitution Calculator',
      url: '/calculator',
    },
  },
  {
    id: 'slide-3',
    image: '/assets/aistudio/retat_hero_3_d08c2383.jpg',
    alt: 'Buy Retatrutide 20mg UK - Lyophilized Peptide Vial and Laboratory Box',
    kicker: 'BUY RETATRUTIDE PEPTIDES UK • BATCH TESTED',
    headline: 'Buy Retatrutide 20mg UK',
    headlineHighlight: 'High-Purity Formulation',
    subheading:
      'Buy authentic Retatrutide 20mg vials in the UK independently corroborated by top academic and biomedical laboratories. Fully documented reverse-phase HPLC chromatograms confirming 99.3%+ main peak area, zero racemization, and strictly compliant residual TFA levels below 0.5%.',
    batchTag: 'BATCH #APX-RETA-2026',
    purityBadge: '99.3% HPLC Trace Match',
    specs: [
      { label: 'HPLC PEAK AREA', value: '99.3% Main Peak' },
      { label: 'RESIDUAL TFA', value: '< 0.5% (ICH Compliant)' },
      { label: 'STERILITY', value: '0.22µm Membrane Filtered' },
      { label: 'DOMESTIC STOCK', value: 'Same-Day UK Dispatch' },
    ],
    primaryCta: {
      label: 'Buy Retatrutide 20mg Vial (£38.95)',
      url: '/products/reta-20mg',
    },
    secondaryCta: {
      label: 'Watch 32 Lab Video Reviews',
      url: '/video-reviews',
    },
  },
  {
    id: 'slide-4',
    image: '/assets/aistudio/retat_4_4a23518a.jpg',
    alt: 'Buy Retatrutide Pens UK - Precision Injection Syringe Systems on Laboratory Bench',
    kicker: 'BUY RETATRUTIDE PENS UK • VOLUMETRIC PRECISION',
    headline: 'Buy Retatrutide Pens UK',
    headlineHighlight: 'Precision Injection Systems',
    subheading:
      'Buy Retatrutide multi-dose delivery pens and laboratory syringe systems in the UK. Engineered for exact micro-aliquot dispensing with zero dead-space loss, dial click resistance with ±0.8% volumetric precision, and full compatibility with U-100 and U-50 insulin syringes.',
    batchTag: 'BATCH #DEV-PEN-SYS-26',
    purityBadge: 'Zero Dead-Space Flow',
    specs: [
      { label: 'NEEDLE SPEC', value: '31G Ultra-Fine 5/16"' },
      { label: 'VOLUME ACCURACY', value: '±0.8% Micro-CV' },
      { label: 'FLOW RATE', value: 'Continuous Laminar' },
      { label: 'CALIBRATION', value: '1-Unit Increment Dial' },
    ],
    primaryCta: {
      label: 'Explore Retatrutide Catalog',
      url: '/categories/metabolic-research',
    },
    secondaryCta: {
      label: 'Interactive Dilution Guide',
      url: '/calculator',
    },
  },
  {
    id: 'slide-5',
    image: '/assets/aistudio/retat_hero_5_53028cd3.jpg',
    alt: 'Buy Alluvi Retatrutide UK - 20mg x 2 Bundle Multi-Dose Pen Twin Pack',
    kicker: 'BUY RETATRUTIDE PEN UK • DUAL BUNDLE',
    headline: 'Buy Alluvi Retatrutide UK',
    headlineHighlight: 'Twin Multi-Dose Pen Bundle',
    subheading:
      'Buy Alluvi Retatrutide 20mg x 2 twin pen bundles in the UK for long-term multi-week research protocols. Double-cartridge configuration packaged in sub-zero thermal mailers guaranteed below 4°C upon delivery, backed by independent mass spectrometry batch certificates.',
    batchTag: 'BATCH #ALV-2X20-2026C',
    purityBadge: '99.6% Release Purity',
    specs: [
      { label: 'BUNDLE VALUE', value: '2 x 20mg Pen Systems' },
      { label: 'INTER-BATCH DRIFT', value: '< 0.05 min Retention' },
      { label: 'PACKAGING', value: 'Foil-Lined Thermal Pod' },
      { label: 'SHIPPING', value: 'Free Royal Mail 1PM > £150' },
    ],
    primaryCta: {
      label: 'Buy Twin Bundle (£149.95)',
      url: '/products/alluvi-retatrutide-40mg',
    },
    secondaryCta: {
      label: 'View Lab Analytical Reports',
      url: '/lab-quality',
    },
  },
];


const AUTOPLAY_INTERVAL = 6000;

export default function HeroSlider() {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const activeIndex = ((page % REVOLUTION_SLIDES.length) + REVOLUTION_SLIDES.length) % REVOLUTION_SLIDES.length;
  const currentSlide = REVOLUTION_SLIDES[activeIndex];

  const paginate = useCallback((newDirection: number) => {
    setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
    setProgress(0);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setPage(([prevPage]) => {
      const current = ((prevPage % REVOLUTION_SLIDES.length) + REVOLUTION_SLIDES.length) % REVOLUTION_SLIDES.length;
      const diff = index - current;
      return [prevPage + diff, diff >= 0 ? 1 : -1];
    });
    setProgress(0);
  }, []);

  // Manage progress bar animation & slide timer
  useEffect(() => {
    if (isPaused) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    const startTime = Date.now();
    const intervalTime = 50;

    progressIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / AUTOPLAY_INTERVAL) * 100, 100);
      setProgress(p);
    }, intervalTime);

    timerRef.current = setTimeout(() => {
      paginate(1);
    }, AUTOPLAY_INTERVAL);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [page, isPaused, paginate]);

  // Full-width end-to-end slide transition variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 220, damping: 28 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 220, damping: 28 },
        opacity: { duration: 0.35 },
      },
    }),
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-slate-950 border-b border-slate-800 min-h-[660px] lg:min-h-[720px] flex items-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Revolution Slider: Buy Retatrutide UK - Certified High Purity Retatrutide & Multi-Dose Research Pens"
    >
      {/* 1. TOP END-TO-END TIMELINE PROGRESS BAR */}
      <div className="absolute top-0 left-0 right-0 z-40 h-1 bg-slate-900/80 backdrop-blur-sm">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-cyan-400 to-emerald-400 transition-[width] duration-75 ease-linear shadow-sm shadow-cyan-400/50"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* 2. REVOLUTION SLIDER: END-TO-END SLIDING CANVAS (IMAGE + WORDINGS SLIDE TOGETHER) */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentSlide.id}
          custom={direction}
          variants={slideVariants}
          initial={direction === 0 ? false : 'enter'}
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full flex items-center overflow-hidden"
        >
          {/* END-TO-END BACKGROUND IMAGE: 100% VISIBLE, BRIGHT, CRISP */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={currentSlide.image}
              alt={currentSlide.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center lg:object-right brightness-[1.03] contrast-[1.02]"
              referrerPolicy="no-referrer"
            />

            {/* HIGH-VISIBILITY LIGHTING GRADIENTS:
                Only a gentle, soft gradient on the left under the text,
                leaving the center and right 60% COMPLETELY CLEAR AND BRIGHT! */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 via-40% to-transparent to-75% pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />
          </div>

          {/* ANIMATED WORDINGS LAYER (FLOATING OVER THE LEFT SIDE) */}
          <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 py-16">
            <div className="max-w-xl lg:max-w-2xl space-y-6">
              {/* LAYER 1: KICKER BADGE & BATCH TAG */}
              <motion.div
                initial={{ opacity: 0, x: -30, filter: 'blur(4px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="flex flex-wrap items-center gap-3"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/90 border border-cyan-700/80 text-cyan-300 text-xs font-mono uppercase tracking-wider backdrop-blur-md shadow-lg">
                  <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{currentSlide.kicker}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-300 text-xs font-mono backdrop-blur-md">
                  <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{currentSlide.batchTag}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-cyan-300 font-semibold">{currentSlide.purityBadge}</span>
                </div>
              </motion.div>

              {/* LAYER 2: MAIN REVOLUTION HEADLINE */}
              <motion.div
                initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.65,
                  delay: 0.25,
                  type: 'spring' as const,
                  stiffness: 120,
                  damping: 20,
                }}
              >
                <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] text-balance drop-shadow-lg">
                  <span>{currentSlide.headline} </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 drop-shadow">
                    {currentSlide.headlineHighlight}
                  </span>
                </h1>
              </motion.div>

              {/* LAYER 3: SCIENTIFIC SUBHEADING */}
              <motion.p
                initial={{ opacity: 0, y: 25, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.55, delay: 0.38 }}
                className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl lg:max-w-2xl drop-shadow"
              >
                {currentSlide.subheading}
              </motion.p>

              {/* LAYER 4: 4-COLUMN MINI-SPECS GRID */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-xl"
              >
                {currentSlide.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="p-2.5 bg-slate-950/85 backdrop-blur-md border border-slate-800 rounded-xl shadow-md"
                  >
                    <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">
                      {spec.label}
                    </span>
                    <span className="text-xs font-semibold font-mono text-cyan-300 truncate block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* LAYER 5: HIGH-IMPACT CALL-TO-ACTION BUTTONS */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.62 }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <Link
                  href={currentSlide.primaryCta.url}
                  className="px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 shrink-0"
                >
                  <span>{currentSlide.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href={currentSlide.secondaryCta.url}
                  className="px-5 py-3.5 bg-slate-900/90 hover:bg-slate-800 text-slate-100 border border-slate-700/90 hover:border-slate-600 rounded-xl font-medium text-xs transition-colors backdrop-blur-md flex items-center gap-2 shrink-0 shadow-md"
                >
                  <FlaskConical className="w-4 h-4 text-cyan-400" />
                  <span>{currentSlide.secondaryCta.label}</span>
                </Link>
              </motion.div>

              {/* LAYER 6: TRUST BADGES */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.72 }}
                className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-300 border-t border-slate-800/80"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Reverse-Phase HPLC &gt; 99.4%</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Royal Mail Special Delivery 1PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>UK Cold-Chain Guaranteed</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* FLOATING PRODUCT CALLOUT (OVER RIGHT SIDE OF VISIBLE IMAGE) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden xl:block absolute right-16 bottom-20 z-20"
          >
            <div className="bg-slate-950/90 backdrop-blur-md border border-cyan-500/40 rounded-2xl p-4 shadow-2xl space-y-2 max-w-xs">
              <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                <span className="flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-cyan-400" />
                  <span>{currentSlide.purityBadge}</span>
                </span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </span>
              </div>
              <p className="text-xs text-white font-bold truncate">
                {currentSlide.headline} {currentSlide.headlineHighlight}
              </p>
              <div className="text-[11px] text-slate-400 font-mono flex items-center justify-between pt-1 border-t border-slate-800">
                <span>{currentSlide.batchTag}</span>
                <span className="text-cyan-400 font-semibold">UK In-Stock</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* 3. REVOLUTION SLIDER: END-TO-END LEFT & RIGHT EDGE ARROW CONTROLS */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-3.5 rounded-full bg-slate-950/85 hover:bg-slate-900 border border-slate-700/80 hover:border-cyan-500 text-white shadow-2xl transition-all hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-md group/arrow"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 text-slate-300 group-hover/arrow:text-cyan-300 transition-colors" />
      </button>

      <button
        onClick={() => paginate(1)}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-3.5 rounded-full bg-slate-950/85 hover:bg-slate-900 border border-slate-700/80 hover:border-cyan-500 text-white shadow-2xl transition-all hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-md group/arrow"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 text-slate-300 group-hover/arrow:text-cyan-300 transition-colors" />
      </button>

      {/* 4. BOTTOM REVOLUTION SLIDER CONTROL DOCK */}
      <div className="absolute bottom-4 left-0 right-0 z-30 px-6 sm:px-12 flex flex-col sm:flex-row items-center justify-between gap-3 pointer-events-none">
        {/* Slide Counter & Play/Pause */}
        <div className="pointer-events-auto flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-slate-800 text-xs font-mono text-slate-400 shadow-xl">
          <span className="text-cyan-400 font-bold font-mono">
            0{activeIndex + 1}
          </span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-400 font-mono">0{REVOLUTION_SLIDES.length}</span>
          <span className="w-1 h-3 border-r border-slate-700" />
          <button
            onClick={() => setIsPaused((prev) => !prev)}
            className="p-1 text-slate-400 hover:text-white transition-colors"
            title={isPaused ? 'Resume Revolution Autoplay' : 'Pause Revolution Autoplay'}
            aria-label={isPaused ? 'Resume Revolution Autoplay' : 'Pause Revolution Autoplay'}
          >
            {isPaused ? (
              <span className="flex items-center gap-1 text-[11px] text-cyan-400">
                <Play className="w-3 h-3 fill-cyan-400" />
                <span>Play</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <Pause className="w-3 h-3" />
                <span>Pause</span>
              </span>
            )}
          </button>
        </div>

        {/* 5-Slide Interactive Thumbnail / Indicator Tabs */}
        <div className="pointer-events-auto flex items-center gap-2">
          {REVOLUTION_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                onClick={() => goToSlide(idx)}
                className={`group/btn relative transition-all duration-300 focus:outline-none flex items-center gap-2 py-1 px-2.5 rounded-lg border ${
                  isActive
                    ? 'bg-slate-900/95 border-cyan-500 text-white shadow-lg shadow-cyan-500/25 ring-1 ring-cyan-500/40'
                    : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
                aria-label={`Jump to slide 0${idx + 1}: ${slide.headline}`}
              >
                <div
                  className={`w-2 h-2 rounded-full transition-colors ${
                    isActive ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600 group-hover/btn:bg-slate-400'
                  }`}
                />
                <span className="text-[11px] font-mono hidden md:inline truncate max-w-[120px]">
                  0{idx + 1} {slide.headline.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* UK Compliance Tag */}
        <div className="pointer-events-auto hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-slate-800 text-[11px] font-mono text-emerald-400 shadow-xl">
          <Award className="w-3.5 h-3.5 text-emerald-400" />
          <span>UK Legal In-Vitro Research</span>
        </div>
      </div>
    </div>
  );
}
