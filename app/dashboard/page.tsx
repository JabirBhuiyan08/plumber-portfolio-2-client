// app/dashboard/page.tsx
'use client';

import { useState } from 'react';
import {
  useBlogs,
  useBookings,
  useContactSubmissions,
  useDashboardStats,
  useDeleteBlog,
  useDeleteBooking,
  useDeleteContactSubmission,
  useUpdateBookingStatus,
  useUpdateContactStatus,
} from '@/lib/dashboard/hooks';
import {
  BookingStatus,
  ContactStatus,
  formatDate,
  getBookingStatusColor,
  getContactStatusColor,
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  FileText,
  MessageSquare,
  CalendarCheck,
  TrendingUp,
  Eye,
  Trash2,
  RefreshCw,
  Plus,
} from 'lucide-react';

function StatCard({ title, value, icon: Icon, trend }: { title: string; value: string | number; icon: React.ElementType; trend?: string }) {
  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <p className="text-xs text-muted-foreground">
            <TrendingUp className="inline h-3 w-3 mr-1" />
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteType, setDeleteType] = useState<'blog' | 'booking' | 'contact' | null>(null);
  const [statusDialog, setStatusDialog] = useState<{
    open: boolean;
    id: string;
    type: 'booking' | 'contact';
    currentStatus: string;
  }>({ open: false, id: '', type: 'booking', currentStatus: '' });
  const [adminNote, setAdminNote] = useState('');

  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: blogs, isLoading: blogsLoading } = useBlogs();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();
  const { data: contacts, isLoading: contactsLoading } = useContactSubmissions();

  const deleteBlog = useDeleteBlog();
  const deleteBooking = useDeleteBooking();
  const deleteContact = useDeleteContactSubmission();
  const updateBookingStatus = useUpdateBookingStatus();
  const updateContactStatus = useUpdateContactStatus();

  const handleDelete = async () => {
    if (!deleteId || !deleteType) return;

    try {
      switch (deleteType) {
        case 'blog':
          await deleteBlog.mutateAsync(deleteId);
          break;
        case 'booking':
          await deleteBooking.mutateAsync(deleteId);
          break;
        case 'contact':
          await deleteContact.mutateAsync(deleteId);
          break;
      }
      toast.success(`${deleteType} deleted successfully`);
    } catch (error) {
      toast.error(`Failed to delete ${deleteType}`);
    } finally {
      setDeleteId(null);
      setDeleteType(null);
    }
  };

  const handleStatusUpdate = async () => {
    const { id, type, currentStatus } = statusDialog;
    try {
      switch (type) {
        case 'booking':
          await updateBookingStatus.mutateAsync({ id, status: currentStatus as BookingStatus });
          break;
        case 'contact':
          await updateContactStatus.mutateAsync({ id, status: currentStatus as ContactStatus, adminNote });
          break;
      }
      toast.success(`${type} status updated successfully`);
      setStatusDialog({ open: false, id: '', type: 'booking', currentStatus: '' });
      setAdminNote('');
    } catch (error) {
      toast.error(`Failed to update ${type} status`);
    }
  };

  if (statsLoading || blogsLoading || bookingsLoading || contactsLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
        <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Manage your content and submissions</p>
        </div>
        <Button
          variant="default"
          size="sm"
          onClick={() => window.location.href = '/dashboard/blogs/create'}
          className="w-full sm:w-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Blog
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Blogs"
          value={stats?.totalBlogs || 0}
          icon={FileText}
        />
        <StatCard
          title="Total Bookings"
          value={stats?.totalBookings || 0}
          icon={CalendarCheck}
          trend={`${stats?.pendingBookings || 0} pending`}
        />
        <StatCard
          title="Contact Submissions"
          value={stats?.totalContacts || 0}
          icon={MessageSquare}
          trend={`${stats?.pendingContacts || 0} unread`}
        />
        <StatCard
          title="Completion Rate"
          value={`${Math.round(((stats?.completedBookings || 0) / (stats?.totalBookings || 1)) * 100)}%`}
          icon={TrendingUp}
        />
      </div>

      <Tabs defaultValue="blogs" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto">
          <TabsTrigger value="blogs">Blogs ({stats?.totalBlogs || 0})</TabsTrigger>
          <TabsTrigger value="bookings">Bookings ({stats?.totalBookings || 0})</TabsTrigger>
          <TabsTrigger value="contacts">Contacts ({stats?.totalContacts || 0})</TabsTrigger>
        </TabsList>

        <TabsContent value="blogs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Blog Posts</CardTitle>
              <CardDescription>Manage your blog posts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Created At</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {blogs && blogs.length > 0 ? (
                      blogs.map((blog) => (
                        <TableRow key={blog.id}>
                          <TableCell className="font-medium">
                            {truncateText(blog.title, 50)}
                          </TableCell>
                          <TableCell>{blog.authorName}</TableCell>
                          <TableCell>{formatDate(blog.createdAt)}</TableCell>
                          <TableCell>{blog.viewCount || 0}</TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => window.location.href = `/dashboard/blogs/${blog.id}/edit`}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setDeleteId(blog.id);
                                  setDeleteType('blog');
                                }}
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
                          No blogs found. Create your first blog post!
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Booking Requests</CardTitle>
              <CardDescription>Manage customer booking requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created At</TableHead>
                      <TableHead className="w-[130px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings && bookings.length > 0 ? (
                      bookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell className="font-medium">{booking.name}</TableCell>
                          <TableCell>{booking.email}</TableCell>
                          <TableCell>{booking.number}</TableCell>
                          <TableCell>
                            <Badge className={getBookingStatusColor(booking.status || 'PENDING')}>
                              {booking.status || 'PENDING'}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(booking.createdAt)}</TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setStatusDialog({
                                  open: true,
                                  id: booking.id,
                                  type: 'booking',
                                  currentStatus: booking.status || 'PENDING'
                                })}
                              >
                                Update
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setDeleteId(booking.id);
                                  setDeleteType('booking');
                                }}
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
                        <TableCell colSpan={6} className="text-center text-muted-foreground h-32">
                          No bookings found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Contact Submissions</CardTitle>
              <CardDescription>View and manage contact form submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created At</TableHead>
                      <TableHead className="w-[130px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contacts && contacts.length > 0 ? (
                      contacts.map((contact) => (
                        <TableRow key={contact.id}>
                          <TableCell className="font-medium">{contact.name}</TableCell>
                          <TableCell>{contact.email}</TableCell>
                          <TableCell className="max-w-md">
                            {truncateText(contact.message, 50)}
                          </TableCell>
                          <TableCell>
                            <Badge className={getContactStatusColor(contact.status)}>
                              {contact.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(contact.createdAt)}</TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setStatusDialog({
                                  open: true,
                                  id: contact.id,
                                  type: 'contact',
                                  currentStatus: contact.status
                                })}
                              >
                                Update
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setDeleteId(contact.id);
                                  setDeleteType('contact');
                                }}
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
                        <TableCell colSpan={6} className="text-center text-muted-foreground h-32">
                          No contact submissions found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this {deleteType}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={statusDialog.open} onOpenChange={(open) => !open && setStatusDialog({ ...statusDialog, open: false })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update {statusDialog.type} Status</DialogTitle>
            <DialogDescription>
              Change the status of this {statusDialog.type}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Status</Label>
              <Select
                value={statusDialog.currentStatus}
                onValueChange={(value) => setStatusDialog({ ...statusDialog, currentStatus: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusDialog.type === 'booking' && (
                    <>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                    </>
                  )}
                  {statusDialog.type === 'contact' && (
                    <>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="READ">Read</SelectItem>
                      <SelectItem value="REPLIED">Replied</SelectItem>
                      <SelectItem value="RESOLVED">Resolved</SelectItem>
                      <SelectItem value="SPAM">Spam</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>
            {statusDialog.type === 'contact' && (
              <div>
                <Label>Admin Note</Label>
                <Textarea
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Add a note about this contact submission..."
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setStatusDialog({ ...statusDialog, open: false })}>
              Cancel
            </Button>
            <Button onClick={handleStatusUpdate}>Update Status</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}