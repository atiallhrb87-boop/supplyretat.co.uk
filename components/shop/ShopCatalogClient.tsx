'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ChevronRight, SlidersHorizontal, ShieldCheck, Truck, FileSpreadsheet } from 'lucide-react';
import { Product } from '@/lib/types';
import ProductCard from '../product/ProductCard';

export default function ShopCatalogClient({ products }: { products: Product[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'purity' | 'name'>('default');

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter((p) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.strength.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Category
      if (activeCategory === 'all') return true;
      if (activeCategory === 'retatrutide') return p.name.toLowerCase().includes('retatrutide');
      if (activeCategory === 'pens') return p.format === 'Multi-Dose Pen';
      if (activeCategory === 'vials') return p.format === 'Lyophilized Vial';
      return p.category === activeCategory;
    });

    // Sort
    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.priceGBP - b.priceGBP);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.priceGBP - a.priceGBP);
    } else if (sortBy === 'purity') {
      result = [...result].sort((a, b) => b.purityPercent - a.purityPercent);
    } else if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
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
              Shop Peptides Catalog
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>HPLC Tested & Certified Batches</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Clinical Retatrutide Sourcing Catalog
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Fully tested and verified for laboratory research and clinical protocols. Secure certified <strong>99.8% pure Retatrutide</strong> lyophilized peptide vials or clinical-precision device pen delivery systems.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <Truck className="w-4 h-4" />
              <span>Next-day insulated cold-chain delivery</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1.5 text-cyan-400">
              <FileSpreadsheet className="w-4 h-4" />
              <span>Includes Certificate of Analysis (COA)</span>
            </div>
            <span>·</span>
            <span>66 Compounds Available</span>
          </div>
        </div>
      </div>

      {/* Main Catalog Section */}
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-6">
        {/* Controls Bar: Search & Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by compound name, strength, or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Result Count & Sorting */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">
              Showing <strong className="text-white font-mono">{filteredAndSortedProducts.length}</strong> products
            </span>

            <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort products by"
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-200 focus:outline-none focus:border-cyan-400 cursor-pointer"
              >
                <option value="default">Default Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="purity">Highest Purity (%)</option>
                <option value="name">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-900/80 rounded-xl border border-slate-800 overflow-x-auto">
          {[
            { id: 'all', label: 'All Compounds (66)' },
            { id: 'retatrutide', label: 'Retatrutide' },
            { id: 'pens', label: 'Multi-Dose Pens' },
            { id: 'vials', label: 'Lyophilized Vials' },
            { id: 'metabolic-research', label: 'Metabolic' },
            { id: 'recovery-research', label: 'Recovery (BPC/TB)' },
            { id: 'peptide-blends', label: 'Blends' },
            { id: 'hormone-research', label: 'Hormones' },
            { id: 'nootropic-research', label: 'Nootropics' },
            { id: 'research-supplies', label: 'Lab Supplies' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredAndSortedProducts.length === 0 ? (
          <div className="py-20 text-center space-y-3 bg-slate-900/40 border border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-sm">
              No research compounds matched your filter criteria.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSortBy('default');
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg inline-block transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
