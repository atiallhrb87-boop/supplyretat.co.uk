'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, FileCheck, ArrowRight, Check } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '../cart/CartContext';
import CoaModal from '../hplc/CoaModal';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isCoaOpen, setIsCoaOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleOpenCoa = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsCoaOpen(true);
  };

  return (
    <>
      <div className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl">
        {/* Product Image Slot */}
        <Link href={`/products/${product.slug}`} className="relative aspect-[4/3] bg-slate-950 overflow-hidden block">
          <Image
            src={product.image}
            alt={`${product.name} - ${product.purityPercent}% HPLC Certified UK`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />

          {/* Quick COA Preview Trigger */}
          <button
            onClick={handleOpenCoa}
            className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-mono text-cyan-300 bg-slate-950/80 hover:bg-slate-900 border border-cyan-800/60 rounded-md backdrop-blur-sm transition-colors flex items-center gap-1.5 shadow-sm"
            title="Inspect HPLC Certificate of Analysis"
          >
            <FileCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>{product.purityPercent}% COA</span>
          </button>
        </Link>

        {/* Product Details */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            {/* Clean Unboxed Metadata */}
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
              <span className="uppercase font-mono text-[11px] text-cyan-400">
                {product.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px]">
                CAS {product.casNumber}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
              <Link href={`/products/${product.slug}`}>
                {product.name}
              </Link>
            </h3>

            {/* Short clinical description */}
            <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          {/* Price & Purchase Actions */}
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold font-mono text-white tabular-nums">
                  £{product.priceGBP.toFixed(2)}
                </span>
                {product.compareAtPriceGBP && (
                  <span className="text-xs font-mono text-slate-500 line-through tabular-nums">
                    £{product.compareAtPriceGBP.toFixed(2)}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">
                In Stock · Next-Day UK Delivery
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAdd}
                className={`p-2.5 rounded-lg text-xs font-semibold transition-all ${
                  added
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20'
                }`}
                aria-label={`Add ${product.name} to requisition`}
              >
                {added ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ShoppingBag className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <CoaModal
        product={product}
        isOpen={isCoaOpen}
        onClose={() => setIsCoaOpen(false)}
      />
    </>
  );
}
