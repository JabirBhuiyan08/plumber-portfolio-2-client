import { type ReactNode } from 'react';
import { DashboardAuthGuard } from '@/components/dashboard/auth-guard';
import { DashboardSidebar } from '@/components/dashboard/sidebar';

export const metadata = {
  title: 'Dashboard | QuickFlow Builds',
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardAuthGuard>
      <div className="flex min-h-screen flex-col lg:flex-row">
        <DashboardSidebar />
        <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6 md:px-8 lg:px-10 bg-gray-50 dark:bg-gray-950">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </DashboardAuthGuard>
  );
}