import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Calendar, Clock, User, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { ARTICLES, getArticleBySlug, getAllArticles } from '@/lib/data/articles';
import { getProductBySlug } from '@/lib/data/products';
import { constructMetadata } from '@/lib/seo/metadata';
import { generateArticleSchema, generateBreadcrumbSchema } from '@/lib/seo/schema-generators';
import JsonLd from '@/components/seo/JsonLd';
import ProductCard from '@/components/product/ProductCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((art) => ({
    slug: art.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return constructMetadata({
      title: 'Article Not Found | ApexPeptides UK',
      description: 'The requested scientific guide could not be located.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/research/${article.slug}`,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords],
    type: 'article',
  });
}

export default async function ResearchArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const linkedProducts = article.linkedProducts
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const articleSchema = generateArticleSchema(article);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Research Silo', url: '/research/what-is-retatrutide-triple-agonist-mechanism' },
    { name: article.title, url: `/research/${article.slug}` },
  ]);

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      <div className="min-h-screen bg-slate-950 text-slate-100">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-4xl mx-auto px-6 py-3">
            <nav className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <Link href="/research/what-is-retatrutide-triple-agonist-mechanism" className="hover:text-white transition-colors">
                Research Silo
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-cyan-400 font-medium truncate max-w-sm">
                {article.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Article Header */}
        <header className="border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-12">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="font-mono text-cyan-400 uppercase tracking-wider">
                Laboratory Research Review
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {article.publishedDate}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {article.title}
            </h1>

            {/* Author Byline */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-800 text-xs">
              <div className="w-9 h-9 rounded-full bg-cyan-950/80 border border-cyan-800/50 flex items-center justify-center text-cyan-400 font-mono font-bold">
                {article.author.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-white">{article.author.name}</div>
                <div className="text-slate-400 text-[11px]">{article.author.role} · {article.author.credentials}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Article Content & Contextual Anchors */}
        <main className="max-w-4xl mx-auto px-6 py-12">
          <article className="prose prose-invert prose-cyan max-w-none text-slate-300 text-sm leading-relaxed space-y-6">
            <div className="p-4 bg-cyan-950/20 border border-cyan-800/40 rounded-xl text-xs text-cyan-300 font-medium">
              <strong>Executive Summary:</strong> {article.excerpt}
            </div>

            {/* Render article markdown sections */}
            <div className="space-y-4 leading-relaxed">
              {article.contentMarkdown
                .trim()
                .split('\n\n')
                .map((paragraph, idx) => {
                  if (paragraph.startsWith('### ')) {
                    return (
                      <h3 key={idx} className="text-lg font-bold text-white pt-4">
                        {paragraph.replace('### ', '')}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith('- ')) {
                    const items = paragraph.split('\n- ');
                    return (
                      <ul key={idx} className="list-disc pl-5 space-y-2 text-slate-300">
                        {items.map((item, i) => (
                          <li key={i}>{item.replace(/^- /, '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={idx} className="text-slate-300">
                      {paragraph}
                    </p>
                  );
                })}
            </div>
          </article>

          {/* Contextual Link Equity Card / Conversion Box */}
          <div className="mt-12 p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Laboratory Requisition Access
              </div>
              <h4 className="text-base font-bold text-white">
                Acquire Verified Analytical Grade Retatrutide
              </h4>
              <p className="text-xs text-slate-400">
                UK domestic cold-chain distribution with authenticated HPLC spectra and batch COA.
              </p>
            </div>
            <Link
              href="/products/alluvi-retatrutide-40mg-injectable-pen"
              className="px-4 py-2.5 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors shrink-0 inline-flex items-center gap-2"
            >
              <span>View Alluvi 40mg Pen</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Linked Products Grid */}
          {linkedProducts.length > 0 && (
            <div className="mt-16 pt-12 border-t border-slate-800">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white">
                  Referenced Chemical Compounds in This Article
                </h3>
                <p className="text-xs text-slate-400">
                  Compounds analyzed above are available for laboratory research in the UK.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {linkedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
