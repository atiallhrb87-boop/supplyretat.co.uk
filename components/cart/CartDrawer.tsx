'use client';

import React, { useState } from 'react';
import { X, Trash2, ShieldCheck, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './CartContext';

export default function CartDrawer() {
  const { items, removeFromCart, updateQuantity, clearCart, totalItems, subtotalGBP, isCartOpen, setIsCartOpen } = useCart();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [orderReference, setOrderReference] = useState('');
  const [orderError, setOrderError] = useState('');
  const [formData, setFormData] = useState({
    institution: 'Cambridge Bioscience Laboratory',
    researcherName: 'Dr. Marcus Vance',
    email: 'm.vance@cambridge-research.ac.uk',
    address: '14 Bio-Innovation Way, Laboratory Unit 4',
    city: 'Cambridge',
    postcode: 'CB4 0FW',
    orderNotes: 'Ensure cold-chain pack with sub-zero ice pods for Retatrutide stability.',
  });

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 150;
  const progressPercent = Math.min(100, (subtotalGBP / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalGBP);
  const shippingCost = subtotalGBP >= FREE_SHIPPING_THRESHOLD || subtotalGBP === 0 ? 0 : 8.95;
  const grandTotalGBP = subtotalGBP + shippingCost;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingOrder(true);
    setOrderError('');

    const generatedRef = `#SR-UK-${Date.now().toString().slice(-4)}`;
    setOrderReference(generatedRef);

    try {
      const itemsList = items.map((i) => ({
        product: i.product.name,
        quantity: i.quantity,
        unitPrice: `£${i.product.priceGBP.toFixed(2)}`,
        lineTotal: `£${(i.product.priceGBP * i.quantity).toFixed(2)}`,
        batch: i.product.batchId,
      }));

      const res = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'order',
          name: formData.researcherName,
          email: formData.email,
          institution: formData.institution,
          subject: `[Order Requisition ${generatedRef}] ${formData.researcherName} (£${grandTotalGBP.toFixed(2)})`,
          message: formData.orderNotes,
          compoundInterest: items.map((i) => i.product.name).join(', '),
          metadata: {
            orderReference: generatedRef,
            leadInvestigator: formData.researcherName,
            institution: formData.institution,
            deliveryAddress: `${formData.address}, ${formData.city}, ${formData.postcode}`,
            itemsCount: totalItems,
            items: itemsList,
            subtotalGBP: `£${subtotalGBP.toFixed(2)}`,
            shippingCost: shippingCost === 0 ? 'FREE Special Delivery 1PM' : `£${shippingCost.toFixed(2)}`,
            grandTotalGBP: `£${grandTotalGBP.toFixed(2)}`,
            dispatchGuarantee: 'Royal Mail Special Delivery Guaranteed by 1:00 PM',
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
        throw new Error(
          data.error || 'Could not dispatch order email via Zoho Mail. Please contact support@supplyretat.co.uk or WhatsApp.'
        );
      }

      setCheckoutStep('success');
    } catch (err: any) {
      console.error('Order email dispatch failed:', err);
      setOrderError(
        err?.message || 'Order email could not be sent via Zoho Mail. Please try again or contact support@supplyretat.co.uk.'
      );
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => {
          setIsCartOpen(false);
          setCheckoutStep('cart');
        }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-white">Laboratory Requisition Basket</span>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                {totalItems} items
              </span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                setCheckoutStep('cart');
              }}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-6 py-3 bg-slate-950/40 border-b border-slate-800/60">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                <Truck className="w-3.5 h-3.5 text-cyan-400" />
                {subtotalGBP >= FREE_SHIPPING_THRESHOLD ? (
                  <span className="text-emerald-400 font-semibold">
                    Free Royal Mail Special Delivery Unlocked!
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-cyan-300">£{remainingForFreeShipping.toFixed(2)}</strong> for Free Next-Day Cold-Chain
                  </span>
                )}
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {progressPercent.toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-cyan-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Content Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {checkoutStep === 'cart' && (
              <>
                {items.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
                      <Truck className="w-6 h-6" />
                    </div>
                    <p className="text-slate-400 text-sm">Your research requisition basket is empty.</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors inline-block"
                    >
                      Explore Certified Peptides
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="p-3 bg-slate-800/50 border border-slate-800 rounded-xl flex gap-3 items-center"
                      >
                        <div className="relative w-16 h-16 rounded-lg bg-slate-950 overflow-hidden shrink-0 border border-slate-700/60">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-white truncate">
                            {product.name}
                          </h4>
                          <div className="text-[11px] font-mono text-cyan-400 mt-0.5">
                            Batch: {product.batchId} ({product.purityPercent}% HPLC)
                          </div>
                          <div className="text-xs font-bold font-mono text-white mt-1 tabular-nums">
                            £{product.priceGBP.toFixed(2)}
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <div className="flex items-center border border-slate-700 rounded-lg bg-slate-900">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="px-2 py-0.5 text-xs text-slate-400 hover:text-white"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-mono font-semibold text-white tabular-nums">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="px-2 py-0.5 text-xs text-slate-400 hover:text-white"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {checkoutStep === 'checkout' && (
              <form onSubmit={handlePlaceOrder} id="checkout-form" className="space-y-4">
                <div className="p-3 bg-cyan-950/30 border border-cyan-800/40 rounded-lg text-xs text-cyan-300">
                  <strong>UK Research Delivery Guarantee:</strong> All orders undergo cold-chain packaging and dispatch via Royal Mail Special Delivery Guaranteed by 1:00 PM.
                </div>

                {orderError && (
                  <div className="p-3 bg-rose-950/50 border border-rose-700/60 rounded-lg text-xs text-rose-200 space-y-1.5">
                    <div className="font-semibold text-rose-300">Order email could not be sent</div>
                    <p className="text-[11px] leading-relaxed text-rose-200/90">{orderError}</p>
                    <p className="text-[11px] text-slate-300">
                      You can also send your order directly to{' '}
                      <a href="mailto:support@supplyretat.co.uk" className="text-cyan-300 underline">
                        support@supplyretat.co.uk
                      </a>{' '}
                      or via{' '}
                      <a href="https://wa.me/447480278486" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline">
                        WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                )}

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-300 mb-1 font-medium">Institution / Laboratory</label>
                    <input
                      type="text"
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1 font-medium">Lead Investigator Name</label>
                    <input
                      type="text"
                      required
                      value={formData.researcherName}
                      onChange={(e) => setFormData({ ...formData, researcherName: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1 font-medium">Institutional Email (For COA dispatch)</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1 font-medium">Delivery Address</label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">City</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">UK Postcode</label>
                      <input
                        type="text"
                        required
                        value={formData.postcode}
                        onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </form>
            )}

            {checkoutStep === 'success' && (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white">Requisition Transmitted &amp; Received</h3>
                <div className="text-xs font-mono text-cyan-400 bg-slate-800/80 py-1.5 px-3 rounded inline-block border border-slate-700">
                  Order Reference: {orderReference || '#SR-UK-2026-8842'}
                </div>
                <div className="p-3 bg-emerald-950/40 border border-emerald-800/50 rounded-xl text-left text-xs space-y-1 text-emerald-300 font-sans">
                  <div className="font-semibold text-emerald-200">Instant Email Delivery Confirmed:</div>
                  <div className="text-[11px] text-slate-300">
                    Requisition sent directly to <strong className="text-emerald-400 font-mono">support@supplyretat.co.uk</strong>.
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
                  A verification confirmation, digital COA packet, and Royal Mail tracking number have been routed to <strong>{formData.email}</strong>.
                </p>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-left text-xs space-y-2 font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>Dispatch Mode:</span>
                    <span className="text-white">Royal Mail Special Delivery 1PM</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Packaging:</span>
                    <span className="text-white">Insulated Cold-Chain Thermal Kit</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Total Paid:</span>
                    <span className="text-emerald-400 font-bold">£{grandTotalGBP.toFixed(2)} GBP</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    clearCart();
                    setCheckoutStep('cart');
                    setIsCartOpen(false);
                  }}
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs rounded-lg transition-colors"
                >
                  Return to Laboratory Storefront
                </button>
              </div>
            )}
          </div>

          {/* Footer Summary */}
          {items.length > 0 && checkoutStep !== 'success' && (
            <div className="p-6 border-t border-slate-800 bg-slate-950/80 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Requisition Subtotal</span>
                  <span className="font-mono font-semibold text-white">£{subtotalGBP.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Royal Mail Special Delivery (Cold-Chain)</span>
                  <span className="font-mono text-white">
                    {shippingCost === 0 ? (
                      <span className="text-emerald-400 font-bold">FREE</span>
                    ) : (
                      `£${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-800 text-sm font-bold text-white">
                  <span>Total Amount (GBP)</span>
                  <span className="font-mono text-cyan-400 tabular-nums">£{grandTotalGBP.toFixed(2)}</span>
                </div>
              </div>

              {checkoutStep === 'cart' ? (
                <button
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full py-3 px-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <span>Proceed to Laboratory Requisition</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="w-1/3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    form="checkout-form"
                    disabled={isSubmittingOrder}
                    className="w-2/3 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-xl transition-colors shadow-lg shadow-cyan-500/20 disabled:opacity-50"
                  >
                    {isSubmittingOrder
                      ? 'Transmitting Order...'
                      : `Confirm Requisition (£${grandTotalGBP.toFixed(2)})`}
                  </button>
                </div>
              )}

              <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Lab-Tested &amp; Verified
                </span>
                <span>·</span>
                <span>UK Domestic Dispatch</span>
                <span>·</span>
                <span>COA Verified</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
