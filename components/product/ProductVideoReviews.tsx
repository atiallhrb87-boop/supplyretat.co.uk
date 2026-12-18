'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Play,
  Star,
  CheckCircle2,
  MapPin,
  X,
  FlaskConical,
  ExternalLink,
  Video,
  ShieldCheck
} from 'lucide-react';
import { VideoReview } from '@/lib/data/videoReviews';

interface ProductVideoReviewsProps {
  productName: string;
  reviews: VideoReview[];
}

export default function ProductVideoReviews({ productName, reviews }: ProductVideoReviewsProps) {
  const [activeVideo, setActiveVideo] = useState<VideoReview | null>(null);

  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="mt-16 pt-12 border-t border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
            <Video className="w-4 h-4" />
            <span>Independent Laboratory Verification</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Verified Video Reviews for {productName}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Watch UK researchers verify HPLC peak purity, vial vacuum snap, and cold-chain temperature logger readings.
          </p>
        </div>

        <Link
          href="/video-reviews"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors shrink-0"
        >
          <span>Explore All 32 Video Reviews</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Grid of Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.slice(0, 3).map((review) => (
          <div
            key={review.id}
            onClick={() => setActiveVideo(review)}
            className="group bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl overflow-hidden flex flex-col cursor-pointer transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Thumbnail */}
            <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
              <Image
                src={review.thumbnail}
                alt={review.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                <div className="w-11 h-11 rounded-full bg-cyan-500/90 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                </div>
              </div>

              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-mono text-cyan-300 border border-slate-800">
                {review.category}
              </div>

              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-slate-300">
                {review.duration}
              </div>
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {review.title}
                </h4>
                <p className="text-[11px] text-slate-300 mt-1 line-clamp-2 italic leading-relaxed">
                  &ldquo;{review.keyFinding}&rdquo;
                </p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5 truncate">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="truncate">{review.author}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400 truncate">{review.location}</span>
                </div>
                <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-2.5 h-2.5 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Video Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-3.5 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                  Verified Video Protocol • {activeVideo.category}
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

            {/* Video Player */}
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

            {/* Content Details */}
            <div className="p-6 bg-slate-950 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">{activeVideo.title}</h3>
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

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                <FlaskConical className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-cyan-400 uppercase">
                    Analytical Protocol Finding
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    &ldquo;{activeVideo.keyFinding}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium text-xs transition-colors"
                >
                  Close Video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
