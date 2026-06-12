// app/dashboard/blogs/create/page.tsx
'use client';

import { useState } from 'react';
import { useCreateBlog } from '@/lib/dashboard/hooks';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { ArrowLeft, Save, Eye, FileText, Link as LinkIcon, Image as ImageIcon, Search } from 'lucide-react';

export default function CreateBlogPage() {
  const router = useRouter();
  const createBlog = useCreateBlog();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: '',
    imageAlt: '',
    referenceLink: '',
    authorName: '',
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    publishedAt: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await createBlog.mutateAsync(formData);
      toast.success('Blog created successfully');
      router.push('/dashboard/blogs');
    } catch (error) {
      toast.error('Failed to create blog');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/dashboard/blogs')}
              className="mb-2 sm:mb-0"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mt-2">Create New Blog Post</h1>
          <p className="text-muted-foreground">Fill in the details below to publish a new blog post</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push('/dashboard/blogs')}>
            Cancel
          </Button>
          <Button type="submit" form="blog-form" disabled={isSaving}>
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? 'Creating...' : 'Create Blog'}
          </Button>
        </div>
      </div>

      <form id="blog-form" onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Basic Information
            </CardTitle>
            <CardDescription>Essential details about your blog post</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-medium">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Enter blog title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
                />
                <p className="text-xs text-muted-foreground">
                  {formData.title.length}/200 characters
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="authorName" className="text-sm font-medium">
                  Author Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="authorName"
                  name="authorName"
                  placeholder="Enter author name"
                  value={formData.authorName}
                  onChange={handleChange}
                  required
                  className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content" className="text-sm font-medium">
                Content <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Write your blog content here..."
                value={formData.content}
                onChange={handleChange}
                className="min-h-[400px] border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white font-mono text-sm"
                required
              />
              <p className="text-xs text-muted-foreground">
                {formData.content.length} characters
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Media Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5" />
              Media & Links
            </CardTitle>
            <CardDescription>Images and external references</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="image">Featured Image URL</Label>
                <div className="relative">
                  <ImageIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="image"
                    name="image"
                    placeholder="https://example.com/image.jpg"
                    value={formData.image}
                    onChange={handleChange}
                    className="pl-9 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageAlt">Image Alt Text</Label>
                <Input
                  id="imageAlt"
                  name="imageAlt"
                  placeholder="Description of the image for accessibility"
                  value={formData.imageAlt}
                  onChange={handleChange}
                  className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
                />
              </div>
            </div>

            {formData.image && (
              <div className="rounded-md border p-4 bg-muted/30">
                <p className="text-sm font-medium mb-2">Image Preview:</p>
                <img
                  src={formData.image}
                  alt={formData.imageAlt || 'Preview'}
                  className="max-h-48 rounded-md object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    toast.error('Invalid image URL');
                  }}
                />
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="referenceLink">Reference Link</Label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="referenceLink"
                    name="referenceLink"
                    placeholder="https://example.com/source"
                    value={formData.referenceLink}
                    onChange={handleChange}
                    className="pl-9 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="publishedAt">Publish Date</Label>
                <Input
                  id="publishedAt"
                  name="publishedAt"
                  type="datetime-local"
                  value={formData.publishedAt}
                  onChange={handleChange}
                  className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
                />
                <p className="text-xs text-muted-foreground">
                  Leave empty to use current date
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SEO Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              SEO Settings
            </CardTitle>
            <CardDescription>Optimize your blog for search engines</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="metaTitle">Meta Title</Label>
              <Input
                id="metaTitle"
                name="metaTitle"
                placeholder="SEO optimized title (60 characters recommended)"
                value={formData.metaTitle}
                onChange={handleChange}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
              />
              <p className="text-xs text-muted-foreground">
                {formData.metaTitle.length}/60 characters recommended
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="metaDescription">Meta Description</Label>
              <Textarea
                id="metaDescription"
                name="metaDescription"
                placeholder="Brief description for search results (160 characters recommended)"
                value={formData.metaDescription}
                onChange={handleChange}
                className="min-h-[80px] border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
              />
              <p className="text-xs text-muted-foreground">
                {formData.metaDescription.length}/160 characters recommended
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="metaKeywords">Meta Keywords</Label>
              <Input
                id="metaKeywords"
                name="metaKeywords"
                placeholder="blog, web development, tutorial"
                value={formData.metaKeywords}
                onChange={handleChange}
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-950 focus:border-black dark:focus:border-white"
              />
              <p className="text-xs text-muted-foreground">
                Separate keywords with commas
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Preview Section */}
        {formData.title && formData.content && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Preview
              </CardTitle>
              <CardDescription>How your blog will appear</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border p-6 space-y-4 bg-muted/30">
                <h3 className="text-2xl font-bold">{formData.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>By {formData.authorName || 'Anonymous'}</span>
                  <span>•</span>
                  <span>{formData.publishedAt ? new Date(formData.publishedAt).toLocaleDateString() : 'Draft'}</span>
                </div>
                {formData.image && (
                  <img
                    src={formData.image}
                    alt={formData.imageAlt || 'Preview'}
                    className="w-full max-h-96 rounded-lg object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-wrap">{formData.content.slice(0, 500)}</p>
                  {formData.content.length > 500 && (
                    <p className="text-muted-foreground italic">... (preview truncated)</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </form>
    </div>
  );
}