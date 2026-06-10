// types/dashboard.ts

// ==================== Blog Types ====================
export type Blog = {
  id: string;
  title: string;
  content: string;
  image: string;
  imageAlt: string;
  referenceLink: string;
  authorName: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  viewCount?: number | null;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string | null;
};

export type BlogInput = {
  title: string;
  content: string;
  image: string;
  imageAlt: string;
  referenceLink: string;
  authorName: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  publishedAt?: string;
};

export type BlogFilters = {
  search?: string;
  authorName?: string;
  fromDate?: string;
  toDate?: string;
};

// ==================== Contact Form Types ====================
export type ContactStatus = 'PENDING' | 'READ' | 'REPLIED' | 'RESOLVED' | 'SPAM';

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string | null;
  adminNote?: string | null;
};

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  status?: ContactStatus;
  adminNote?: string;
};

export type ContactFilters = {
  search?: string;
  status?: ContactStatus;
  fromDate?: string;
  toDate?: string;
};

// ==================== Book Now Types ====================
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export type BookNow = {
  id: string;
  name: string;
  email: string;
  number: string;
  address: string;
  message: string;
  status?: BookingStatus | null;
  preferredDate?: string | null;
  preferredTime?: string | null;
  createdAt: string;
  updatedAt: string;
  confirmedAt?: string | null;
  cancelledAt?: string | null;
  adminNote?: string | null;
};

export type BookNowInput = {
  name: string;
  email: string;
  number: string;
  address: string;
  message: string;
  status?: BookingStatus;
  preferredDate?: string;
  preferredTime?: string;
  adminNote?: string;
};

export type BookingFilters = {
  search?: string;
  status?: BookingStatus;
  fromDate?: string;
  toDate?: string;
  email?: string;
  phone?: string;
};

// ==================== Dashboard Stats Types ====================
export type DashboardStats = {
  totalBlogs: number;
  totalContacts: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  recentContacts: ContactSubmission[];
  recentBookings: BookNow[];
  recentBlogs: Blog[];
};

// ==================== Helper Functions ====================
export function unwrapList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    if (Array.isArray(obj.data)) return obj.data as T[];
    if (Array.isArray(obj.items)) return obj.items as T[];
    if (obj.data && typeof obj.data === 'object') {
      const inner = (obj.data as Record<string, unknown>).items;
      if (Array.isArray(inner)) return inner as T[];
    }
  }
  return [];
}

export function unwrapItem<T>(payload: unknown): T {
  if (payload && typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    if ('data' in obj && obj.data && typeof obj.data === 'object') {
      return obj.data as T;
    }
  }
  return payload as T;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getContactStatusColor(status: ContactStatus): string {
  const colors = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    READ: 'bg-blue-100 text-blue-800',
    REPLIED: 'bg-purple-100 text-purple-800',
    RESOLVED: 'bg-green-100 text-green-800',
    SPAM: 'bg-red-100 text-red-800',
  };
  return colors[status];
}

export function getBookingStatusColor(status: BookingStatus): string {
  const colors = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    COMPLETED: 'bg-blue-100 text-blue-800',
  };
  return colors[status];
}

export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

export type ApiResponse<T = unknown> = {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
};

export type PaginatedResponse<T> = {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type PaginationParams = {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};