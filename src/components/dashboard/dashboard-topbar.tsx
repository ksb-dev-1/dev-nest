import { Layers, Plus } from "lucide-react";

import { Button } from "../ui/button";
import { MobileSidebar } from "./mobile-sidebar";
import { SidebarContent } from "./sidebar-content";

export function DashboardTopbar() {
  return (
    <div className="h-16 border-b flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <MobileSidebar>
          <SidebarContent />
        </MobileSidebar>
        <div> Searchbar</div>
      </div>
      <div className="items-center gap-2 hidden md:flex">
        <Button>
          <Plus /> New Item
        </Button>
        <Button variant="secondary">
          <Layers /> New Collection
        </Button>
      </div>
      <div className="flex items-center gap-2 md:hidden">
        <Button size="icon">
          <Plus />
        </Button>
        <Button size="icon" variant="secondary">
          <Layers />
        </Button>
      </div>
    </div>
  );
}
