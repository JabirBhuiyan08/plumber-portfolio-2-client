// hooks.ts
'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import {
  unwrapItem,
  unwrapList,
  type Blog,
  type BlogInput,
  type BookNow,
  type BookNowInput,
  type BookingStatus,
  type ContactSubmission,
  type ContactInput,
  type ContactStatus,
} from './types';

// ---------- Blogs ----------
export function useBlogs() {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: async () => unwrapList<Blog>(await apiFetch('/api/blogs')),
  });
}

export function useBlog(id?: string) {
  return useQuery({
    queryKey: ['blogs', id],
    queryFn: async () => unwrapItem<Blog>(await apiFetch(`/api/blogs/${id}`)),
    enabled: !!id,
  });
}

export function useCreateBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: BlogInput) =>
      unwrapItem<Blog>(await apiFetch('/api/blogs', { method: 'POST', body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['blogs'] }),
  });
}

export function useUpdateBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, body }: { id: string; body: BlogInput }) =>
      unwrapItem<Blog>(await apiFetch(`/api/blogs/${id}`, { method: 'PUT', body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['blogs'] }),
  });
}

export function useDeleteBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => apiFetch(`/api/blogs/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['blogs'] }),
  });
}

// ---------- Book Now ----------
export function useBookings() {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: async () => unwrapList<BookNow>(await apiFetch('/api/book-now')),
  });
}

export function useBooking(id?: string) {
  return useQuery({
    queryKey: ['bookings', id],
    queryFn: async () => unwrapItem<BookNow>(await apiFetch(`/api/book-now/${id}`)),
    enabled: !!id,
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: BookNowInput) =>
      unwrapItem<BookNow>(await apiFetch('/api/book-now', { method: 'POST', body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

export function useUpdateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, body }: { id: string; body: BookNowInput }) =>
      unwrapItem<BookNow>(await apiFetch(`/api/book-now/${id}`, { method: 'PUT', body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

export function useDeleteBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => apiFetch(`/api/book-now/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: BookingStatus }) =>
      apiFetch(`/api/book-now/${id}`, {
        method: 'PATCH',
        body: { status },
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

// ---------- Contact Submissions ----------
export function useContactSubmissions() {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: async () => unwrapList<ContactSubmission>(await apiFetch('/api/contact')),
  });
}

export function useContactSubmission(id?: string) {
  return useQuery({
    queryKey: ['contacts', id],
    queryFn: async () => unwrapItem<ContactSubmission>(await apiFetch(`/api/contact/${id}`)),
    enabled: !!id,
  });
}

export function useCreateContactSubmission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: ContactInput) =>
      unwrapItem<ContactSubmission>(await apiFetch('/api/contact', { method: 'POST', body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contacts'] }),
  });
}

export function useUpdateContactSubmission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, body }: { id: string; body: ContactInput }) =>
      unwrapItem<ContactSubmission>(await apiFetch(`/api/contact/${id}`, { method: 'PUT', body })),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contacts'] }),
  });
}

export function useDeleteContactSubmission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => apiFetch(`/api/contact/${id}`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contacts'] }),
  });
}

export function useUpdateContactStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
      adminNote,
    }: {
      id: string;
      status: ContactStatus;
      adminNote?: string;
    }) =>
      apiFetch(`/api/contact/${id}`, {
        method: 'PATCH',
        body: { status, adminNote },
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contacts'] }),
  });
}

// ---------- Dashboard Stats ----------
export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const [blogs, bookings, contacts] = await Promise.all([
        unwrapList<Blog>(await apiFetch('/api/blogs')),
        unwrapList<BookNow>(await apiFetch('/api/book-now')),
        unwrapList<ContactSubmission>(await apiFetch('/api/contact')),
      ]);

      return {
        totalBlogs: blogs.length,
        totalBookings: bookings.length,
        pendingBookings: bookings.filter(b => b.status === 'PENDING').length,
        confirmedBookings: bookings.filter(b => b.status === 'CONFIRMED').length,
        completedBookings: bookings.filter(b => b.status === 'COMPLETED').length,
        cancelledBookings: bookings.filter(b => b.status === 'CANCELLED').length,
        totalContacts: contacts.length,
        pendingContacts: contacts.filter(c => c.status === 'PENDING').length,
        readContacts: contacts.filter(c => c.status === 'READ').length,
        repliedContacts: contacts.filter(c => c.status === 'REPLIED').length,
        resolvedContacts: contacts.filter(c => c.status === 'RESOLVED').length,
        spamContacts: contacts.filter(c => c.status === 'SPAM').length,
      };
    },
  });
}