// types/index.ts
export type UserRole = 'USER';

export interface AuthUser {
  id: string;
  name?: string;
  email: string;
  role?: UserRole;
  phone?: string;
  emailVerified?: Date;
  createdAt?: Date;
  image?: string;
}

export interface AuthSession {
  user: AuthUser;
  session: {
    id: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string;
    userAgent?: string;
  };
}

export interface User {
  id: string;
  name?: string;
  email: string;
  emailVerified?: Date;
  image?: string;
  role?: UserRole;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phoneNumber?: string | null;
  details: string;
}

export interface PostData {
  id: string;
  title: string;
  subtitle?: string | null;
  content: string;
  authorName: string;
  authorEmail: string;
  imageUrl?: string | null;
  imageAltText?: string | null;
  publishedAt: Date;
  updatedAt: Date;
  isPublished: boolean;
}

// Blog Types
export interface BlogData {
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
  createdAt: Date;
}

export interface BookNowData {
  id: string;
  name: string;
  email: string;
  number: string;
  address: string;
  message: string;
  createdAt: Date;
}

export interface ContactSubmissionData {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: Date;
}

// API Response Types - No 'any' used
export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  error?: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  message?: string;
  data: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Union type for API responses
export type ApiResponseType<T> = ApiSuccessResponse<T> | ApiErrorResponse;

// Request Types
export interface CreateBlogInput {
  title: string;
  content: string;
  image: string;
  imageAlt: string;
  referenceLink: string;
  authorName: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface UpdateBlogInput extends Partial<CreateBlogInput> {
  id: string;
}

export interface CreateBookNowInput {
  name: string;
  email: string;
  number: string;
  address: string;
  message: string;
}

export interface CreateContactInput {
  name: string;
  email: string;
  message: string;
}

// Express Request Extensions
// declare global {
//   namespace Express {
//     interface Request {
//       user?: AuthUser;
//     }
//   }
// }

// Error Type
export interface AppError extends Error {
  statusCode?: number;
  code?: string;
}