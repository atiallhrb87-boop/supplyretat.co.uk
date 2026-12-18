'use client';

import React, { useState } from 'react';
import { CartProvider } from '../cart/CartContext';
import CartDrawer from '../cart/CartDrawer';
import Navbar from './Navbar';
import Footer from './Footer';
import SeoBlueprintModal from '../seo/SeoBlueprintModal';
import WhatsAppFloatingWidget from './WhatsAppFloatingWidget';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isBlueprintOpen, setIsBlueprintOpen] = useState(false);

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
        <Navbar onOpenSeoBlueprint={() => setIsBlueprintOpen(true)} />
        <div className="flex-1">{children}</div>
        <Footer />
        <CartDrawer />
        <WhatsAppFloatingWidget />
        <SeoBlueprintModal
          isOpen={isBlueprintOpen}
          onClose={() => setIsBlueprintOpen(false)}
        />
      </div>
    </CartProvider>
  );
}
