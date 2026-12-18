import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';
import InboxPageClient from '@/components/inbox/InboxPageClient';

export const metadata: Metadata = constructMetadata({
  title: 'Zoho Mail Communications Relay | support@supplyretat.co.uk | SUPPLY-RETA',
  description:
    'Real-time Zoho Mail communications receiver for support@supplyretat.co.uk. Inbound scientific requisitions, HPLC verification requests, and peptide sourcing inquiries.',
  path: '/inbox',
});

export default function InboxPage() {
  return <InboxPageClient />;
}
