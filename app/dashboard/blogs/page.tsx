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
  ExternalLink,
  TrendingUp,
} from 'lucide-react';

function StatsCard({ title, value, icon: Icon, color = 'default' }: { 
  title: string; 
  value: string | number; 
  icon: React.ElementType;
  color?: 'default' | 'blue';
}) {
  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color === 'blue' ? 'text-blue-600' : 'text-muted-foreground'}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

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
      <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
        <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const totalViews = blogs?.reduce((sum, blog) => sum + (blog.viewCount || 0), 0) || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blog Management</h1>
          <p className="text-muted-foreground">Create and manage your blog posts</p>
        </div>
        <Button onClick={handleCreate} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Create Blog
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard title="Total Blogs" value={blogs?.length || 0} icon={FileText} />
        <StatsCard title="Total Views" value={totalViews.toLocaleString()} icon={TrendingUp} color="blue" />
        <StatsCard title="Authors" value={authors.length} icon={User} />
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Search and filter blog posts</CardDescription>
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
              <Select value={filterAuthor} onValueChange={setFilterAuthor}>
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

      {/* Blog List */}
      <Card>
        <CardHeader>
          <CardTitle>Blog Posts</CardTitle>
          <CardDescription>
            {filteredBlogs?.length || 0} post{filteredBlogs?.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead className="w-[120px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBlogs && filteredBlogs.length > 0 ? (
                  filteredBlogs.map((blog) => (
                    <TableRow key={blog.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="line-clamp-1">{truncateText(blog.title, 60)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span>{blog.authorName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{blog.viewCount || 0}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span>{formatDate(blog.createdAt)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleView(blog)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(blog.id)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setDeleteId(blog.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground h-32">
                      {searchTerm || filterAuthor !== 'ALL' 
                        ? 'No blogs match your filters.' 
                        : 'No blogs found. Create your first blog post!'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Blog Post?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this blog post and all its content.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* View Dialog */}
      <Dialog open={viewDialog.open} onOpenChange={(open) => !open && setViewDialog({ open: false, blog: null })}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Blog Post Details</DialogTitle>
            <DialogDescription>Complete information about this blog post</DialogDescription>
          </DialogHeader>
          {viewDialog.blog && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-muted-foreground">Title</Label>
                  <p className="font-medium break-words">{viewDialog.blog.title}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Author</Label>
                  <p className="font-medium">{viewDialog.blog.authorName}</p>
                </div>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Content</Label>
                <div className="mt-1 p-4 bg-muted rounded-md max-h-60 overflow-y-auto whitespace-pre-wrap">
                  {viewDialog.blog.content}
                </div>
              </div>
              
              {viewDialog.blog.image && (
                <div>
                  <Label className="text-muted-foreground">Image</Label>
                  <div className="mt-1 flex items-start gap-3">
                    <img 
                      src={viewDialog.blog.image} 
                      alt={viewDialog.blog.imageAlt || 'Blog image'} 
                      className="h-24 w-24 object-cover rounded-md border"
                    />
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Alt: {viewDialog.blog.imageAlt || 'No alt text'}</p>
                      <a 
                        href={viewDialog.blog.image} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline inline-flex items-center"
                      >
                        View full image <ExternalLink className="h-3 w-3 ml-1" />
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
                {viewDialog.blog.referenceLink && (
                  <div>
                    <Label className="text-muted-foreground">Reference Link</Label>
                    <a 
                      href={viewDialog.blog.referenceLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center break-all"
                    >
                      {viewDialog.blog.referenceLink} <ExternalLink className="h-3 w-3 ml-1 shrink-0" />
                    </a>
                  </div>
                )}
              </div>
              
              <div>
                <Label className="text-muted-foreground">Meta Title</Label>
                <p className="font-medium">{viewDialog.blog.metaTitle || 'Not specified'}</p>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Meta Description</Label>
                <p className="font-medium">{viewDialog.blog.metaDescription || 'Not specified'}</p>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Meta Keywords</Label>
                <p className="font-medium">{viewDialog.blog.metaKeywords || 'Not specified'}</p>
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-muted-foreground">Created At</Label>
                  <p className="font-medium">{formatDate(viewDialog.blog.createdAt)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Last Updated</Label>
                  <p className="font-medium">{formatDate(viewDialog.blog.updatedAt)}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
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