'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Sparkles, Menu, X, ChevronRight, FlaskConical, ShieldCheck, Video, BookOpen, Mail, Home } from 'lucide-react';
import { useCart } from '../cart/CartContext';

interface NavbarProps {
  onOpenSeoBlueprint?: () => void;
}

export default function Navbar({ onOpenSeoBlueprint }: NavbarProps) {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Shop Peptides', href: '/shop', icon: FlaskConical },
    { label: 'Dosage Guide', href: '/dosage', icon: FlaskConical },
    { label: 'Lab Quality', href: '/lab-reports', icon: ShieldCheck },
    { label: 'Video Reviews', href: '/video-reviews', icon: Video },
    { label: 'Blog', href: '/blog', icon: BookOpen },
    { label: 'Inquiries & Shipping', href: '/contact', icon: Mail },
  ];

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 py-3.5">
          {/* Brand Zone */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-cyan-950/80 border border-cyan-800/60 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500 transition-colors shadow-sm">
              <FlaskConical className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-black tracking-wider text-white group-hover:text-cyan-400 transition-colors whitespace-nowrap leading-tight">
                SUPPLY-RETA
              </span>
              <span className="text-[10px] font-mono tracking-wider text-cyan-400/90 whitespace-nowrap leading-none mt-0.5">
                Lab-tested &amp; lab-verified
              </span>
            </div>
          </Link>


          {/* Desktop Navigation: Exact 7 Links */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-6 text-xs font-semibold text-slate-300">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1.5 transition-colors whitespace-nowrap border-b-2 ${
                    active
                      ? 'text-cyan-400 border-cyan-400'
                      : 'text-slate-300 border-transparent hover:text-white hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* For medium screens (md to xl): compact nav links */}
          <nav className="hidden md:flex xl:hidden items-center gap-3 text-xs font-semibold text-slate-300">
            <Link
              href="/shop"
              className={`py-1 ${isActive('/shop') ? 'text-cyan-400 font-bold' : 'hover:text-white'}`}
            >
              Shop
            </Link>
            <Link
              href="/dosage"
              className={`py-1 ${isActive('/dosage') ? 'text-cyan-400 font-bold' : 'hover:text-white'}`}
            >
              Dosage
            </Link>
            <Link
              href="/lab-reports"
              className={`py-1 ${isActive('/lab-reports') ? 'text-cyan-400 font-bold' : 'hover:text-white'}`}
            >
              Lab Quality
            </Link>
            <Link
              href="/video-reviews"
              className={`py-1 ${isActive('/video-reviews') ? 'text-cyan-400 font-bold' : 'hover:text-white'}`}
            >
              Reviews
            </Link>
            <Link
              href="/blog"
              className={`py-1 ${isActive('/blog') ? 'text-cyan-400 font-bold' : 'hover:text-white'}`}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className={`py-1 ${isActive('/contact') ? 'text-cyan-400 font-bold' : 'hover:text-white'}`}
            >
              Shipping
            </Link>
          </nav>

          {/* Right Action Zone: SEO Blueprint + Cart Button + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {onOpenSeoBlueprint && (
              <button
                onClick={onOpenSeoBlueprint}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono text-cyan-400 hover:text-cyan-300 bg-slate-900 border border-slate-800 rounded-lg transition-colors"
                title="Open Enterprise SEO Blueprint"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>SEO Blueprint</span>
              </button>
            )}


            <button
              onClick={() => setIsCartOpen(true)}
              suppressHydrationWarning
              className="relative px-3.5 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 shadow-sm"
              aria-label="View shopping basket"
            >
              <ShoppingBag className="w-4 h-4 text-slate-950" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 text-[11px] font-mono font-bold bg-slate-950 text-cyan-300 rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800 rounded-lg md:hidden transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer / Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[61px] z-30 bg-slate-950/98 border-b border-slate-800 shadow-2xl backdrop-blur-xl animate-fadeIn">
          <div className="max-w-7xl mx-auto px-6 py-4 space-y-1">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </Link>
              );
            })}


            {onOpenSeoBlueprint && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenSeoBlueprint();
                }}
                className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium text-cyan-400 hover:bg-slate-900 border border-slate-800/80 transition-colors mt-2"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Inspect SEO Blueprint</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
