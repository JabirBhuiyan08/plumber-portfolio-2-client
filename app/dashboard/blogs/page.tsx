// app/dashboard/blogs/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  useBlogs,
  useDeleteBlog,
} from '@/lib/dashboard/hooks';
import {
  type Blog,
  formatDate,
  truncateText,
} from '@/lib/dashboard/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import {
  Trash2,
  Eye,
  RefreshCw,
  Plus,
  Edit,
  User,
  Calendar,
  FileText,
  ExternalLink
} from 'lucide-react';

export default function BlogsManagementPage() {
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewDialog, setViewDialog] = useState<{
    open: boolean;
    blog: Blog | null;
  }>({ open: false, blog: null });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAuthor, setFilterAuthor] = useState<string>('ALL');

  const { data: blogs, isLoading } = useBlogs();
  const deleteBlog = useDeleteBlog();

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteBlog.mutateAsync(deleteId);
      toast.success('Blog deleted successfully');
    } catch {
      toast.error('Failed to delete blog');
    } finally {
      setDeleteId(null);
    }
  };

  const handleView = (blog: Blog) => {
    setViewDialog({ open: true, blog });
  };

  const handleEdit = (id: string) => {
    router.push(`/dashboard/blogs/${id}/edit`);
  };

  const handleCreate = () => {
    router.push('/dashboard/blogs/create');
  };

  const authors = Array.from(new Set(blogs?.map(b => b.authorName) || []));

  const filteredBlogs = blogs?.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.authorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAuthor = filterAuthor === 'ALL' || blog.authorName === filterAuthor;
    return matchesSearch && matchesAuthor;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <RefreshCw className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const totalViews = blogs?.reduce((sum, blog) => sum + (blog.viewCount || 0), 0) || 0;

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Blog Management</h1>
          <p className="text-muted-foreground">Create and manage your blog posts</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Create Blog
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Blogs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{blogs?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {totalViews.toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Authors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{authors.length}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Search</Label>
              <Input
                placeholder="Search by title, content, or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Author</Label>
              <Select
                value={filterAuthor}
                onValueChange={(value) => setFilterAuthor(value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Authors</SelectItem>
                  {authors.map((author) => (
                    <SelectItem key={author} value={author}>
                      {author}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Blog Posts ({filteredBlogs?.length || 0})</CardTitle>
          <CardDescription>View and manage all blog posts</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBlogs && filteredBlogs.length > 0 ? (
                filteredBlogs.map((blog) => (
                  <TableRow key={blog.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                        {truncateText(blog.title, 50)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-2 text-muted-foreground" />
                        {blog.authorName}
                      </div>
                    </TableCell>
                    <TableCell>{blog.viewCount || 0}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                        {formatDate(blog.createdAt)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleView(blog)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEdit(blog.id)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => setDeleteId(blog.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    No blogs found. Create your first blog post!
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this blog post.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={viewDialog.open} onOpenChange={(open) => !open && setViewDialog({ open: false, blog: null })}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Blog Post Details</DialogTitle>
            <DialogDescription>View complete blog post information</DialogDescription>
          </DialogHeader>
          {viewDialog.blog && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-muted-foreground">Title</Label>
                  <p className="font-medium">{viewDialog.blog.title}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Author</Label>
                  <p className="font-medium">{viewDialog.blog.authorName}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Content</Label>
                <div className="mt-1 p-3 bg-muted rounded-md max-h-60 overflow-y-auto">
                  {viewDialog.blog.content}
                </div>
              </div>
              {viewDialog.blog.image && (
                <div>
                  <Label className="text-muted-foreground">Image</Label>
                  <div className="mt-1 flex items-center gap-2">
                    <img 
                      src={viewDialog.blog.image} 
                      alt={viewDialog.blog.imageAlt} 
                      className="h-32 w-32 object-cover rounded-md"
                    />
                    <div>
                      <p className="text-sm">Alt: {viewDialog.blog.imageAlt}</p>
                      <a 
                        href={viewDialog.blog.image} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 flex items-center"
                      >
                        View Full Image <ExternalLink className="h-3 w-3 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-muted-foreground">Views</Label>
                  <p className="font-medium">{viewDialog.blog.viewCount || 0}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Meta Title</Label>
                <p className="font-medium">{viewDialog.blog.metaTitle || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Meta Description</Label>
                <p className="font-medium">{viewDialog.blog.metaDescription || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Meta Keywords</Label>
                <p className="font-medium">{viewDialog.blog.metaKeywords || 'N/A'}</p>
              </div>
              {viewDialog.blog.referenceLink && (
                <div>
                  <Label className="text-muted-foreground">Reference Link</Label>
                  <a 
                    href={viewDialog.blog.referenceLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 flex items-center"
                  >
                    {viewDialog.blog.referenceLink} <ExternalLink className="h-3 w-3 ml-1" />
                  </a>
                </div>
              )}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-muted-foreground">Created At</Label>
                  <p className="font-medium">{formatDate(viewDialog.blog.createdAt)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Updated At</Label>
                  <p className="font-medium">{formatDate(viewDialog.blog.updatedAt)}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialog({ open: false, blog: null })}>
              Close
            </Button>
            <Button onClick={() => {
              if (viewDialog.blog) {
                handleEdit(viewDialog.blog.id);
              }
            }}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Blog
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}