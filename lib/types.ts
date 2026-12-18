export interface PriceVariation {
  id: string;
  name: string;
  quantity: number;
  discountPercent: number;
  priceGBP: number;
  unitPriceGBP: number;
}

export interface StrengthVariant {
  label: string;
  slug: string;
  priceGBP: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subTitle: string;
  category: 'metabolic-research' | 'recovery-research' | 'peptide-blends' | 'hormone-research' | 'nootropic-research' | 'research-supplies';
  categoryLabel: string;
  format: 'Multi-Dose Pen' | 'Lyophilized Vial' | 'Dual Peptide Blend' | 'Sterile Solution' | 'Laboratory Consumable';
  strength: string;
  dosageMg: number;
  purityPercent: number; // e.g. 99.6
  casNumber: string;
  sequence?: string;
  molecularFormula: string;
  molecularWeight: string;
  batchId: string;
  sku: string;
  priceGBP: number;
  compareAtPriceGBP?: number;
  inStock: boolean;
  rating: number; // e.g. 4.95
  reviewCount: number;
  image: string;
  shortDescription: string;
  fullScientificDescription: string;
  targetReceptors: string[];
  variations: PriceVariation[];
  strengthVariants?: StrengthVariant[];
  hplcReport: {
    analysisDate: string;
    laboratoryName: string;
    analystSignature: string;
    purityResult: number;
    retentionTimeMinutes: number;
    massSpectrometryResult: string;
    appearance: string;
    solubility: string;
    endotoxinEuMg: string;
  };
  storageRequirements: string;
  targetKeywords: {
    transactional: string[];
    commercial: string[];
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedSlugs: string[];
}

export interface CategoryInfo {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  description: string;
  primaryKeywords: string[];
  heroBadge: string;
}

export interface ResearchArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishedDate: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    credentials: string;
  };
  primaryKeyword: string;
  secondaryKeywords: string[];
  excerpt: string;
  contentMarkdown: string;
  linkedProducts: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariation?: PriceVariation;
}
