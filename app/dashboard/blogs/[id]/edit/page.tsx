// app/dashboard/blogs/edit/[id]/page.tsx (Alternative cleaner version)
'use client';

import { useState, useEffect, use } from 'react';
import { useBlog, useUpdateBlog } from '@/lib/dashboard/hooks';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

function BlogForm({ blog, onSubmit }: { blog: any; onSubmit: (data: any) => Promise<void> }) {
  const [formData, setFormData] = useState({
    title: blog?.title || '',
    content: blog?.content || '',
    image: blog?.image || '',
    imageAlt: blog?.imageAlt || '',
    referenceLink: blog?.referenceLink || '',
    authorName: blog?.authorName || '',
    metaTitle: blog?.metaTitle || '',
    metaDescription: blog?.metaDescription || '',
    metaKeywords: blog?.metaKeywords || '',
    publishedAt: blog?.publishedAt || '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      // Error handling is done in parent
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Title *</Label>
          <Input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Author Name *</Label>
          <Input
            name="authorName"
            value={formData.authorName}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Content *</Label>
        <Textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          className="h-96"
          required
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Image URL</Label>
          <Input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>
        <div className="space-y-2">
          <Label>Image Alt Text</Label>
          <Input
            name="imageAlt"
            value={formData.imageAlt}
            onChange={handleChange}
            placeholder="Description of the image"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Reference Link</Label>
          <Input
            name="referenceLink"
            value={formData.referenceLink}
            onChange={handleChange}
            placeholder="https://example.com/source"
          />
        </div>
        <div className="space-y-2">
          <Label>Published At</Label>
          <Input
            name="publishedAt"
            type="datetime-local"
            value={formData.publishedAt}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Meta Title</Label>
          <Input
            name="metaTitle"
            value={formData.metaTitle}
            onChange={handleChange}
            placeholder="SEO Title"
          />
        </div>
        <div className="space-y-2">
          <Label>Meta Description</Label>
          <Input
            name="metaDescription"
            value={formData.metaDescription}
            onChange={handleChange}
            placeholder="SEO Description"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Meta Keywords</Label>
        <Input
          name="metaKeywords"
          value={formData.metaKeywords}
          onChange={handleChange}
          placeholder="keyword1, keyword2, keyword3"
        />
      </div>

      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline" onClick={() => window.location.href = '/dashboard/blogs'}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Update Blog'}
        </Button>
      </div>
    </form>
  );
}

export default function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const { data: blog, isLoading } = useBlog(id);
  const updateBlog = useUpdateBlog();

  const handleSubmit = async (formData: any) => {
    try {
      await updateBlog.mutateAsync({ id, body: formData });
      toast.success('Blog updated successfully');
      router.push('/dashboard/blogs');
    } catch (error) {
      toast.error('Failed to update blog');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 border-2 border-primary border-t-transparent animate-spin rounded-full"></div>
          <span>Loading...</span>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span>Blog not found</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Edit Blog Post</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Using key prop forces a new form instance when blog.id changes */}
          <BlogForm key={blog.id} blog={blog} onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  );
}