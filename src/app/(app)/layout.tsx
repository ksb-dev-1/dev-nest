import type { ReactNode } from "react";

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex">
      <DashboardSidebar />
      <main className="flex-1">
        <DashboardTopbar />
        {children}
      </main>
    </div>
  );
}
