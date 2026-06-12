// app/blogs/[id]/page.tsx
'use client';

import { use } from 'react';
import { useBlog } from '@/lib/dashboard/hooks';
import { formatDate } from '@/lib/dashboard/types';
import { Button } from '@/components/ui/button';
import { 
  RefreshCw, 
  Calendar, 
  User, 
  Eye, 
  ArrowLeft, 
  ExternalLink,
  Clock,
  BookOpen,
  Share2,
  Printer
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Head from 'next/head';

export default function SingleBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: blog, isLoading } = useBlog(id);

  // Calculate read time (approx 200 words per minute)
  const getReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.trim().split(/\s+/).length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return Math.max(3, readTime);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-5">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100"></div>
            <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
          </div>
          <p className="text-gray-500">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🔍</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">Article Not Found</h1>
          <p className="text-gray-500 mb-6">The plumbing guide you are looking for does not exist or has been moved.</p>
          <Link href="/blogs">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Browse All Articles
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const readTime = getReadTime(blog.content);

  return (
    <>
      {/* SEO Metadata */}
      <Head>
        <title>{blog.metaTitle || blog.title} | QuickFlow Builds</title>
        <meta name="description" content={blog.metaDescription || blog.content.slice(0, 160)} />
        <meta name="keywords" content={blog.metaKeywords || ''} />
        <meta name="author" content={blog.authorName} />
        
        {/* Open Graph / Social Media */}
        <meta property="og:title" content={blog.metaTitle || blog.title} />
        <meta property="og:description" content={blog.metaDescription || blog.content.slice(0, 160)} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://quickflowbuilds.com/blogs/${blog.id}`} />
        {blog.image && <meta property="og:image" content={blog.image} />}
        <meta property="og:site_name" content="QuickFlow Builds" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog.metaTitle || blog.title} />
        <meta name="twitter:description" content={blog.metaDescription || blog.content.slice(0, 160)} />
        {blog.image && <meta name="twitter:image" content={blog.image} />}
        
        {/* Article Specific */}
        <meta property="article:published_time" content={blog.publishedAt || blog.createdAt} />
        <meta property="article:modified_time" content={blog.updatedAt} />
        <meta property="article:author" content={blog.authorName} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={`https://quickflowbuilds.com/blogs/${blog.id}`} />
        
        {/* Robots */}
        <meta name="robots" content="index, follow" />
        
        {/* Viewport */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Button 
                variant="ghost" 
                onClick={() => router.back()}
                className="text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-gray-600 hover:text-blue-600 rounded-full"
                  onClick={() => window.print()}
                >
                  <Printer className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-gray-600 hover:text-blue-600 rounded-full"
                  onClick={() => {
                    navigator.share ? navigator.share({ title: blog.title, url: window.location.href }) : navigator.clipboard.writeText(window.location.href);
                  }}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Image with Overlay */}
        {blog.image && (
          <div className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gray-900">
            <img
              src={blog.image}
              alt={blog.imageAlt || blog.title}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
          </div>
        )}

        {/* Article Container */}
        <div className="container mx-auto px-4 py-12 md:py-16">
          <article className="max-w-3xl mx-auto">
            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
              {blog.title}
            </h1>

            {/* Meta Information Card */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-gray-500 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  {blog.authorName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{blog.authorName}</p>
                  <p className="text-xs text-gray-400">Author</p>
                </div>
              </div>
              
              <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{formatDate(blog.publishedAt || blog.createdAt)}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{readTime} min read</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span className="text-sm">{blog.viewCount?.toLocaleString() || 0} views</span>
              </div>
            </div>

            {/* Content with improved typography */}
            <div className="prose prose-slate prose-lg max-w-none 
              prose-headings:font-bold prose-headings:text-gray-800 
              prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl 
              prose-p:text-gray-700 prose-p:leading-relaxed 
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-gray-800 prose-strong:font-semibold
              prose-li:text-gray-700 prose-li:marker:text-blue-500
              prose-blockquote:border-l-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:py-2 prose-blockquote:px-5 prose-blockquote:rounded-r-lg
              prose-img:rounded-xl prose-img:shadow-md
              mb-10">
              <div className="whitespace-pre-wrap">
                {blog.content.split('\n').map((paragraph, idx) => {
                  if (paragraph.trim().startsWith('#')) {
                    const level = paragraph.match(/^#+/)?.[0].length || 1;
                    const text = paragraph.replace(/^#+\s*/, '');
                    if (level === 1) return <h1 key={idx} className="text-3xl font-bold mt-8 mb-4">{text}</h1>;
                    if (level === 2) return <h2 key={idx} className="text-2xl font-bold mt-6 mb-3">{text}</h2>;
                    if (level === 3) return <h3 key={idx} className="text-xl font-semibold mt-5 mb-2">{text}</h3>;
                  }
                  if (paragraph.trim().startsWith('- ') || paragraph.trim().startsWith('• ')) {
                    const items = paragraph.split('\n').filter(l => l.trim().startsWith('-') || l.trim().startsWith('•'));
                    return (
                      <ul key={idx} className="list-disc pl-6 my-4 space-y-2">
                        {items.map((item, i) => (
                          <li key={i} className="text-gray-700">{item.replace(/^[-•]\s*/, '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (paragraph.trim().startsWith('>')) {
                    const quoteText = paragraph.replace(/^>\s*/, '');
                    return (
                      <blockquote key={idx} className="border-l-4 border-blue-500 bg-blue-50/50 pl-4 py-3 my-4 italic text-gray-600 rounded-r-lg">
                        {quoteText}
                      </blockquote>
                    );
                  }
                  if (paragraph.trim() === '') return <div key={idx} className="h-4"></div>;
                  return <p key={idx} className="mb-5 text-gray-700 leading-relaxed">{paragraph}</p>;
                })}
              </div>
            </div>

            {/* Reference Link */}
            {blog.referenceLink && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-5 rounded-r-xl mb-8">
                <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Reference Source
                </p>
                <a
                  href={blog.referenceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-2 break-all text-sm"
                >
                  {blog.referenceLink}
                  <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
                </a>
              </div>
            )}

            {/* Structured Data for SEO (JSON-LD) */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "BlogPosting",
                  "headline": blog.title,
                  "description": blog.metaDescription || blog.content.slice(0, 160),
                  "image": blog.image,
                  "datePublished": blog.publishedAt || blog.createdAt,
                  "dateModified": blog.updatedAt,
                  "author": {
                    "@type": "Person",
                    "name": blog.authorName
                  },
                  "publisher": {
                    "@type": "Organization",
                    "name": "QuickFlow Builds",
                    "logo": {
                      "@type": "ImageObject",
                      "url": "https://quickflowbuilds.com/logo.png"
                    }
                  },
                  "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `https://quickflowbuilds.com/blogs/${blog.id}`
                  },
                  "keywords": blog.metaKeywords,
                  "wordCount": blog.content.trim().split(/\s+/).length,
                  "timeRequired": `PT${readTime}M`
                })
              }}
            />

            {/* Footer Navigation */}
            <div className="border-t border-gray-200 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <Link href="/blogs">
                <Button className="bg-blue-600 hover:bg-blue-700 rounded-full px-6">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  All Articles
                </Button>
              </Link>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="rounded-full"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Back to Top ↑
                </Button>
              </div>
            </div>
          </article>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 bg-white/50 mt-12 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-gray-400 text-sm">© {new Date().getFullYear()} QuickFlow Builds</p>
              <p className="text-xs text-gray-400 mt-2">Expert insights for every plumbing need</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}