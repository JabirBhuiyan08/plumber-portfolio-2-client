// app/blogs/[id]/page.tsx
'use client';

import { use } from 'react';
import { useBlog } from '@/lib/dashboard/hooks';
import { formatDate } from '@/lib/dashboard/types';
import { Button } from '@/components/ui/button';
import { RefreshCw, Calendar, User, Eye, ArrowLeft, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SingleBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: blog, isLoading } = useBlog(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Blog Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
          <Link href="/blogs">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blogs
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // All blogs are published by default - removed status check
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
      </div>

      {/* Hero Image */}
      {blog.image && (
        <div className="relative w-full h-96 overflow-hidden">
          <img
            src={blog.image}
            alt={blog.imageAlt || blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Blog Content */}
      <div className="container mx-auto px-4 py-12">
        <article className="max-w-4xl mx-auto">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {blog.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap gap-4 text-gray-600 mb-8 pb-8 border-b">
            <div className="flex items-center">
              <User className="h-5 w-5 mr-2" />
              <span className="font-medium">{blog.authorName}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              <span>{formatDate(blog.publishedAt || blog.createdAt)}</span>
            </div>
            <div className="flex items-center">
              <Eye className="h-5 w-5 mr-2" />
              <span>{blog.viewCount || 0} views</span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-8">
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {blog.content}
            </div>
          </div>

          {/* Reference Link */}
          {blog.referenceLink && (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
              <p className="text-sm text-gray-600 mb-2">Reference:</p>
              <a
                href={blog.referenceLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 flex items-center break-all"
              >
                {blog.referenceLink}
                <ExternalLink className="h-4 w-4 ml-2 flex-shrink-0" />
              </a>
            </div>
          )}

          {/* Back to Blogs */}
          <div className="border-t pt-8">
            <Link href="/blogs">
              <Button size="lg">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to All Blogs
              </Button>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}