// app/dashboard/blogs/create/page.tsx
'use client';

import { useState } from 'react';
import { useCreateBlog } from '@/lib/dashboard/hooks';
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
    <div className="container mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Create New Blog Post</CardTitle>
        </CardHeader>
        <CardContent>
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
              <Button type="button" variant="outline" onClick={() => router.push('/dashboard/blogs')}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? 'Creating...' : 'Create Blog'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}