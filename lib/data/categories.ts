import { CategoryInfo } from '@/lib/types';

export const CATEGORIES: Record<string, CategoryInfo> = {
  'metabolic-research': {
    slug: 'metabolic-research',
    name: 'Metabolic Research',
    heroBadge: 'Retatrutide, Semaglutide & Multi-Dose Pens',
    metaTitle: 'Metabolic Research Peptides UK | Retatrutide & GLP-1 | ApexPeptides',
    metaDescription: 'Shop verified 99%+ metabolic peptides in the UK. Retatrutide lyophilized vials, Alluvi & VLS multi-dose pens, Tirzepatide & Semaglutide with batch COAs.',
    h1: 'Metabolic Research Peptides & Incretin Multi-Dose Pens',
    description: 'High-purity GLP-1, GIP, and GCGR triple-agonist compounds, dual incretin agonists, and precision multi-dose injection pens calibrated for metabolic kinetic assays.',
    primaryKeywords: [
      'retatrutide 40mg pen',
      'buy retatrutide uk',
      'alluvi retatrutide 40mg pen where to buy',
      'vls retatrutide 20mg injectable pen',
      'retatrutide lyophilized peptide vial 50mg',
      'semaglutide 10mg',
      'tirzepatide 50mg',
    ],
  },
  'recovery-research': {
    slug: 'recovery-research',
    name: 'Recovery Research',
    heroBadge: 'BPC-157, TB-500 & GHK-Cu',
    metaTitle: 'Recovery Research Peptides UK | BPC-157 & TB-500 | ApexPeptides',
    metaDescription: 'Certified BPC-157, TB-500, GHK-Cu Copper, and LL-37 antimicrobial peptides in the UK. 99.6%+ HPLC purity for cellular regeneration and tissue repair research.',
    h1: 'Tissue Recovery & Angiogenesis Research Peptides',
    description: 'High-purity angiogenic and extracellular remodeling peptides, including stable BPC-157 pentadecapeptide, Thymosin Beta-4 (TB-500), and deep blue GHK-Cu copper chelates.',
    primaryKeywords: [
      'buy bpc-157 uk',
      'tb-500 10mg uk',
      'copper peptide ghk-cu 50mg',
      'll-37 antimicrobial peptide',
      'kpv peptide uk',
    ],
  },
  'peptide-blends': {
    slug: 'peptide-blends',
    name: 'Peptide Blends',
    heroBadge: 'Synergistic Co-Lyophilized Formulations',
    metaTitle: 'Peptide Blends UK | BPC-TB, Glow & Klow Blends | ApexPeptides',
    metaDescription: 'Co-lyophilized research peptide blends: BPC-157/TB-500 dual mix, Glow Blend 70mg, Klow Blend 80mg, Semax/Selank. Stoichiometric purity verified in UK labs.',
    h1: 'Co-Lyophilized Research Peptide Blends',
    description: 'Synergistic dual and multi-peptide formulations manufactured with precise stoichiometric molecular balance to minimize laboratory reconstitution steps.',
    primaryKeywords: [
      'bpc-157 tb-500 dual peptide blend',
      'glow blend high-purity peptide mix 70mg',
      'klow blend 80mg',
      'semax selank dual blend',
      'cjc ipam blend uk',
    ],
  },
  'hormone-research': {
    slug: 'hormone-research',
    name: 'Hormone Research',
    heroBadge: 'Secretagogues & Signal Cascades',
    metaTitle: 'Hormone Research Peptides UK | CJC-1295, Ipamorelin & GHRP | Apex',
    metaDescription: 'High-purity secretagogue peptides: CJC-1295 (DAC/no DAC), Ipamorelin, Sermorelin, GHRP-6, Tesamorelin, and Kisspeptin-10. UK cold-chain guaranteed delivery.',
    h1: 'Endocrine & Secretagogue Signaling Peptides',
    description: 'Targeted GHRH analogs, ghrelin receptor agonists, and neuroendocrine signaling peptides synthesized to high analytical standards with zero TFA contamination.',
    primaryKeywords: [
      'cjc-1295 no dac 5mg',
      'ipamorelin 10mg uk',
      'sermorelin 10mg',
      'tesamorelin 10mg',
      'kisspeptin-10 uk',
    ],
  },
  'nootropic-research': {
    slug: 'nootropic-research',
    name: 'Nootropic Research',
    heroBadge: 'Semax, Selank, Pinealon & NAD+',
    metaTitle: 'Nootropic Research Peptides UK | Semax, Selank, Pinealon | Apex',
    metaDescription: 'Buy Semax, Selank, Pinealon, DSIP, Epitalon, and NAD+ coenzyme vials in the UK. Certified 99.5%+ purity for neuroprotection and cellular longevity research.',
    h1: 'Neuroprotective & Longevity Research Peptides',
    description: 'Bioactive regulatory neuropeptides and cellular cofactors investigated for neurotrophic upregulation (BDNF), circadian regulation, and telomeric stability.',
    primaryKeywords: [
      'semax 10mg uk',
      'selank 10mg',
      'pinealon 10mg',
      'dsip delta sleep peptide',
      'nad+ 500mg research vial',
    ],
  },
  'research-supplies': {
    slug: 'research-supplies',
    name: 'Research Supplies',
    heroBadge: 'Pfizer BAC Water & Precision Syringes',
    metaTitle: 'Bacteriostatic Water & Syringes UK | Research Supplies | Apex',
    metaDescription: 'Pfizer Bacteriostatic Water (2ml, 10ml, 30ml with 0.9% Benzyl Alcohol) and 31G U-100 zero dead-space insulin syringes. Same-day UK laboratory dispatch.',
    h1: 'Reconstitution Reagents & Precision Syringes',
    description: 'USP-grade sterile bacteriostatic solvents and ultra-fine insulin syringes calibrated for zero dead-space micro-dosing and accurate analytical dilution.',
    primaryKeywords: [
      'pfizer bacteriostatic water 30ml',
      'bacteriostatic water sterile vial 10ml',
      'insulin syringes 31g 100 units 10 pack',
      'peptide reconstitution supplies uk',
    ],
  },
};

export function getCategoryInfo(slug: string): CategoryInfo | undefined {
  return CATEGORIES[slug];
}

export function getAllCategories(): CategoryInfo[] {
  return Object.values(CATEGORIES);
}
