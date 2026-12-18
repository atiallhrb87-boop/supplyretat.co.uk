import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Video, Play, ShieldCheck, CheckCircle2, Star, ThumbsUp, Sparkles } from 'lucide-react';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema, generateVideoReviewSchema } from '@/lib/seo/schema-generators';
import { VIDEO_REVIEWS } from '@/lib/data/videoReviews';
import JsonLd from '@/components/seo/JsonLd';
import VideoReviewsClient from '@/components/reviews/VideoReviewsClient';

export const metadata: Metadata = constructMetadata({
  title: 'Video Evidence & Researcher Reviews | SUPPLY-RETA UK',
  description: 'Verified UK laboratory researcher reviews, unboxing, cold-chain temperature verification, and HPLC purity analysis for Retatrutide multi-dose pens and vials.',
  path: '/video-reviews',
  keywords: [
    'retatrutide video reviews',
    'uk researcher reviews',
    'retatrutide unboxing uk',
    'verified laboratory feedback',
    'peptide quality review',
  ],
});

export default function VideoReviewsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Video Reviews & Evidence', url: '/video-reviews' },
  ]);
  const videoSchema = generateVideoReviewSchema(VIDEO_REVIEWS);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={videoSchema} />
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
                Video Evidence & Researcher Reviews
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <div className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-7xl mx-auto px-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono uppercase tracking-wider">
              <Video className="w-3.5 h-3.5" />
              <span>Independent Laboratory Feedback</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Video Evidence & Researcher Reviews
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Unfiltered laboratory inspections from verified biomedical investigators across the UK and Europe. Physical cake inspection, vacuum integrity checks, and cold-chain temperature verification.
            </p>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-6 py-12">
          <VideoReviewsClient />
        </main>
      </div>
    </>
  );
}
