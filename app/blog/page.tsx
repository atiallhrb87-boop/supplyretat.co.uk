import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, BookOpen, Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import { getAllArticles } from '@/lib/data/articles';

export const metadata: Metadata = constructMetadata({
  title: 'Retatrutide Clinical Research Blog & Guides | SUPPLY-RETA',
  description: 'In-depth biochemical analysis, clinical research updates, GLP-1/GIP/GCGR pharmacology, and UK regulatory compliance guides for research peptides.',
  path: '/blog',
  keywords: [
    'retatrutide blog uk',
    'peptide research guides',
    'glp-1 triple agonist pharmacology',
    'uk peptide legal compliance',
    'retatrutide vs tirzepatide',
  ],
});

export default function BlogPage() {
  const articles = getAllArticles();

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog & Clinical Resources', url: '/blog' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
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
                Clinical Research Blog & Guides
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <div className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-7xl mx-auto px-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Biomedical Knowledge Hub</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Clinical Retatrutide Resources & Analysis
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Explore peer-reviewed mechanistic insights, UK regulatory guidelines, HPLC laboratory methodologies, and peptide preparation standard operating procedures.
            </p>
          </div>
        </div>

        {/* Article Cards Grid */}
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((art) => (
              <article
                key={art.slug}
                className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                    <span className="text-cyan-400 uppercase">
                      {art.primaryKeyword}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {art.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    <Link href={`/research/${art.slug}`}>
                      {art.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-cyan-400">
                      {art.author.name.charAt(0)}
                    </div>
                    <span className="truncate">{art.author.name}</span>
                  </div>

                  <Link
                    href={`/research/${art.slug}`}
                    className="text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 inline-flex items-center gap-1.5"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
