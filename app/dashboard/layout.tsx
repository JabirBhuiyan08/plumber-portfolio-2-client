import { type ReactNode } from 'react';

import { DashboardAuthGuard } from '@/components/dashboard/auth-guard';
import { DashboardSidebar } from '@/components/dashboard/sidebar';

export const metadata = {
  title: 'Dashboard | Jabir Builds',
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardAuthGuard>
      <div className="flex min-h-[calc(100vh-4rem)] flex-col lg:flex-row">
        <DashboardSidebar />
        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-10">{children}</main>
      </div>
    </DashboardAuthGuard>
  );
}
