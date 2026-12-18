'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Play,
  Star,
  ShieldCheck,
  CheckCircle2,
  X,
  Search,
  Filter,
  MapPin,
  Calendar,
  ExternalLink,
  FlaskConical,
  Award,
  Sparkles,
  Volume2
} from 'lucide-react';
import { VIDEO_REVIEWS, VideoReview } from '@/lib/data/videoReviews';

const CATEGORIES = [
  'All Evidence',
  'HPLC & Purity',
  'Lyophilization & Cake',
  'Cold-Chain & Logistics',
  'Assay & Potency',
] as const;

export default function VideoReviewsClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Evidence');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeVideo, setActiveVideo] = useState<VideoReview | null>(null);

  const filteredReviews = useMemo(() => {
    return VIDEO_REVIEWS.filter((review) => {
      const matchesCategory =
        selectedCategory === 'All Evidence' || review.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        review.title.toLowerCase().includes(q) ||
        review.author.toLowerCase().includes(q) ||
        review.location.toLowerCase().includes(q) ||
        review.productName.toLowerCase().includes(q) ||
        review.keyFinding.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-10">
      {/* Evidence Summary Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-colors" />
          <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
            VERIFIED VIDEO PROTOCOLS
          </span>
          <div className="text-2xl font-bold font-mono text-white">32 Reviews</div>
          <div className="text-[11px] text-cyan-400 mt-0.5 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-cyan-400" />
            <span>100% UK Laboratories</span>
          </div>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-colors" />
          <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
            PEER EVALUATION SCORE
          </span>
          <div className="text-2xl font-bold font-mono text-amber-300">4.98 / 5.0</div>
          <div className="text-[11px] text-amber-400 mt-0.5 flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>Unanimous 5-Star Index</span>
          </div>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-colors" />
          <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
            COLD-CHAIN COMPLIANCE
          </span>
          <div className="text-2xl font-bold font-mono text-white">99.8%</div>
          <div className="text-[11px] text-emerald-400 mt-0.5 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Arrival &lt; 4°C Guaranteed</span>
          </div>
        </div>

        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/10 transition-colors" />
          <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">
            PURITY REPRODUCIBILITY
          </span>
          <div className="text-2xl font-bold font-mono text-white">≥ 99.2%</div>
          <div className="text-[11px] text-blue-400 mt-0.5 flex items-center gap-1">
            <FlaskConical className="w-3 h-3 text-blue-400" />
            <span>C18 Reverse-Phase HPLC</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block ml-1" />
          {CATEGORIES.map((category) => {
            const count =
              category === 'All Evidence'
                ? VIDEO_REVIEWS.length
                : VIDEO_REVIEWS.filter((r) => r.category === category).length;
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-semibold'
                    : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-700/60 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px] md:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by city, researcher, assay..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-8 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Active Count Banner */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <div>
          Showing <span className="text-white font-mono font-semibold">{filteredReviews.length}</span> of{' '}
          <span className="font-mono">{VIDEO_REVIEWS.length}</span> verified laboratory video reviews
        </div>
        {searchQuery && (
          <div className="text-cyan-400">
            Filtered by &ldquo;{searchQuery}&rdquo;
          </div>
        )}
      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map((review) => (
          <div
            key={review.id}
            onClick={() => setActiveVideo(review)}
            className="group bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/20"
          >
            {/* Thumbnail Box */}
            <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
              <Image
                src={review.thumbnail}
                alt={review.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-cyan-500/90 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-cyan-400 transition-all duration-300">
                  <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-[10px] font-mono text-cyan-300">
                {review.category}
              </div>

              {/* Duration and Views Badge */}
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/85 backdrop-blur-sm text-[10px] font-mono text-slate-300">
                <span>{review.duration}</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                {/* Associated Product Link */}
                <div className="text-[11px] font-mono text-cyan-400/90 truncate flex items-center gap-1">
                  <FlaskConical className="w-3 h-3 shrink-0 text-cyan-400" />
                  <span className="truncate">{review.productName}</span>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                  {review.title}
                </h3>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed italic bg-slate-950/40 p-2 rounded-lg border border-slate-850">
                  &ldquo;{review.keyFinding}&rdquo;
                </p>
              </div>

              {/* Footer Meta */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-white font-medium text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{review.author}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <span>{review.location}</span>
                  </div>
                </div>

                <div className="text-right space-y-0.5">
                  <div className="flex items-center gap-0.5 text-amber-400 justify-end">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    {review.date}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <FlaskConical className="w-8 h-8 text-slate-500 mx-auto" />
          <h3 className="text-base font-semibold text-white">No video reviews found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try resetting your search query or choosing another topic category filter.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All Evidence');
              setSearchQuery('');
            }}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Video Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-3.5 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                  Verified Video Review • {activeVideo.category}
                </span>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Close review modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Viewport Area */}
            <div className="relative aspect-[16/9] bg-black flex items-center justify-center overflow-hidden">
              <video
                key={activeVideo.id}
                src={activeVideo.videoUrl}
                poster={activeVideo.thumbnail}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Metadata & Key Findings */}
            <div className="p-6 bg-slate-950 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">{activeVideo.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                    <span className="text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {activeVideo.author}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {activeVideo.location}
                    </span>
                    <span>•</span>
                    <span className="font-mono text-slate-400">{activeVideo.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-amber-400 shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs font-mono font-bold text-white ml-1">5.0</span>
                </div>
              </div>

              {/* Key finding box */}
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                <FlaskConical className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-cyan-400 uppercase">
                    Analytical Result & Corroboration
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    &ldquo;{activeVideo.keyFinding}&rdquo;
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="text-slate-400 flex items-center gap-1.5 truncate max-w-sm">
                  <span>Product Tested:</span>
                  <span className="text-white font-medium truncate">{activeVideo.productName}</span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Link
                    href={`/products/${activeVideo.productSlug}`}
                    onClick={() => setActiveVideo(null)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors shadow-lg"
                  >
                    <span>View Product Details</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium text-xs transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
