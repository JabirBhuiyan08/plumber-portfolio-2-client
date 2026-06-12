'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  X,
  AlertCircle,
} from 'lucide-react';

import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/blogs', label: 'Blog posts', icon: FileText },
  { href: '/dashboard/contact', label: 'Contact', icon: Mail }
];

export function DashboardSidebar() {
  const pathname = usePathname() ?? '/dashboard';
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string, exact = false) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-border/60 bg-background px-4 py-3 lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-linear-to-br from-emerald-500 to-blue-600 text-xs text-white">
            JB
          </span>
          Dashboard
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle sidebar"
        >
          {mobileOpen ? <X /> : <Menu />}
        </Button>
      </div>

      <aside
        className={cn(
          'fixed inset-x-0 top-13 z-40 flex flex-col gap-1 border-b border-border/60 bg-background p-3 lg:sticky lg:top-0 lg:inset-x-auto lg:h-screen lg:w-64 lg:border-b-0 lg:border-r lg:p-4',
          mobileOpen ? 'block' : 'hidden lg:flex',
        )}
      >
        <div className="hidden items-center gap-2 px-2 py-3 lg:flex">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-emerald-500 to-blue-600 text-sm font-bold text-white shadow-sm">
            JB
          </span>
          <div>
            <p className="text-sm font-semibold leading-tight">QuickFlow Builds</p>
            <p className="text-xs text-muted-foreground">Admin dashboard</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1 lg:mt-4">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-2 border-t border-border/60 pt-3">
          {user?.user ? (
            <div className="flex items-center gap-3 rounded-lg bg-muted/40 px-3 py-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 to-blue-600 text-xs font-semibold text-white">
                {(user.user.name?.[0] ?? user.user.email?.[0] ?? 'A').toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{user.user.name || 'Admin'}</p>
                <p className="truncate text-xs text-muted-foreground">{user.user.email}</p>
              </div>
            </div>
          ) : null}
          <Button
            variant="ghost"
            size="sm"
            className="justify-start gap-2"
            onClick={() => logout()}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </aside>
    </>
  );
}
