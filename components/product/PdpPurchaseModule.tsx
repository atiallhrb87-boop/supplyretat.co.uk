'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, FileCheck, Check, ShieldCheck, Tag, Layers } from 'lucide-react';
import { Product, PriceVariation } from '@/lib/types';
import { useCart } from '../cart/CartContext';
import CoaModal from '../hplc/CoaModal';

export default function PdpPurchaseModule({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [selectedVariation, setSelectedVariation] = useState<PriceVariation>(
    product.variations && product.variations.length > 0
      ? product.variations[0]
      : {
          id: `${product.id}-1x`,
          name: '1x Single Unit',
          quantity: 1,
          discountPercent: 0,
          priceGBP: product.priceGBP,
          unitPriceGBP: product.priceGBP,
        }
  );
  const [packQuantity, setPackQuantity] = useState(1);
  const [isCoaOpen, setIsCoaOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const activePriceGBP = selectedVariation.priceGBP;
  const totalPriceGBP = (activePriceGBP * packQuantity).toFixed(2);

  const handleAdd = () => {
    // We add to cart considering the variation and pack multiplier
    addToCart(
      {
        ...product,
        priceGBP: selectedVariation.unitPriceGBP,
      },
      selectedVariation.quantity * packQuantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Category & Status Kicker */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          {product.categoryLabel} · {product.format}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>In Stock · Same-Day Dispatch</span>
        </div>
      </div>

      {/* Main Title & Subtitle */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight leading-snug">
          {product.name}
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          {product.subTitle}
        </p>
      </div>

      {/* Strength Variants Switcher (If Compound Family Has Multiple Strengths) */}
      {product.strengthVariants && product.strengthVariants.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Select Available Strength / Format:</span>
          </label>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/60 rounded-lg">
              {product.strength} (Active)
            </span>
            {product.strengthVariants.map((v) => (
              <Link
                key={v.slug}
                href={`/products/${v.slug}`}
                className="px-3 py-1.5 text-xs font-mono text-slate-300 bg-slate-800/80 hover:bg-slate-800 hover:text-white border border-slate-700 rounded-lg transition-colors"
              >
                {v.label} (£{v.priceGBP.toFixed(2)})
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Price Block */}
      <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl flex items-baseline justify-between">
        <div>
          <span className="text-[11px] text-slate-400 block font-mono">
            {selectedVariation.name}
          </span>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-3xl font-bold font-mono text-white tabular-nums">
              £{totalPriceGBP}
            </span>
            <span className="text-xs font-mono text-slate-400">GBP</span>
            {selectedVariation.discountPercent > 0 && (
              <span className="text-xs font-mono text-emerald-400 font-semibold ml-1">
                Save {selectedVariation.discountPercent}%
              </span>
            )}
          </div>
          {selectedVariation.quantity > 1 && (
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              Effective £{selectedVariation.unitPriceGBP.toFixed(2)} per unit
            </div>
          )}
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800/40 inline-block font-semibold">
            {product.purityPercent}% HPLC Verified
          </span>
          <span className="text-[10px] text-slate-500 block mt-1 font-mono">
            SKU: {product.sku}
          </span>
        </div>
      </div>

      {/* Price Variations / Volume Tier Selectors */}
      {product.variations && product.variations.length > 0 && (
        <div className="space-y-2">
          <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-cyan-400" />
            <span>Volume Pricing Tiers:</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {product.variations.map((v) => {
              const isSelected = selectedVariation.id === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariation(v)}
                  className={`p-3 text-left rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-500/70 text-white shadow-sm'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={isSelected ? 'text-cyan-300' : 'text-slate-200'}>
                      {v.name.split(' (')[0]}
                    </span>
                    {v.discountPercent > 0 && (
                      <span className="text-[10px] text-emerald-400 font-mono font-bold">
                        -{v.discountPercent}%
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-mono font-bold text-white mt-1 tabular-nums">
                    £{v.priceGBP.toFixed(2)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity & Buy Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-slate-700 rounded-xl bg-slate-950 px-2 py-1.5 shrink-0">
            <button
              onClick={() => setPackQuantity(Math.max(1, packQuantity - 1))}
              className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-white rounded transition-colors text-sm font-bold"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="w-8 text-center text-sm font-mono font-bold text-white tabular-nums">
              {packQuantity}
            </span>
            <button
              onClick={() => setPackQuantity(packQuantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-white rounded transition-colors text-sm font-bold"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAdd}
            className={`flex-1 py-3 px-6 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg ${
              added
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Requisition!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Research Basket (£{totalPriceGBP})</span>
              </>
            )}
          </button>
        </div>

        {/* HPLC COA Modal Trigger */}
        <button
          onClick={() => setIsCoaOpen(true)}
          className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-750 text-cyan-300 hover:text-cyan-200 border border-slate-700/80 rounded-xl text-xs font-medium transition-colors flex items-center justify-center gap-2"
        >
          <FileCheck className="w-4 h-4 text-cyan-400" />
          <span>Inspect HPLC Chromatogram & Batch COA ({product.purityPercent}% Pure)</span>
        </button>
      </div>

      {/* E-E-A-T Guarantee Footnote */}
      <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          Triple Mass Spec Verified
        </span>
        <span>·</span>
        <span>Royal Mail 1PM Delivery</span>
      </div>

      <CoaModal
        product={product}
        isOpen={isCoaOpen}
        onClose={() => setIsCoaOpen(false)}
      />
    </div>
  );
}
