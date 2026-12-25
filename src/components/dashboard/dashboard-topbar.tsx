import { Layers } from "lucide-react";

import { Button } from "../ui/button";
import { MobileSidebar } from "./mobile-sidebar";
import { NewItemDialog } from "./new-item-dialog";
import { NewItemForm } from "./new-item-form";
import { Searchbar } from "./searchbar";
import { SidebarContent } from "./sidebar-content";

export function DashboardTopbar() {
  return (
    <div className="h-16 border-b flex items-center justify-between px-4 gap-4">
      <div className="flex flex-1 min-w-0 items-center gap-4">
        <MobileSidebar>
          <SidebarContent />
        </MobileSidebar>
        <Searchbar />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <NewItemDialog>
          <NewItemForm />
        </NewItemDialog>
        <Button variant="secondary" aria-label="New Collection">
          <Layers />
          <span className="hidden md:inline">New Collection</span>
        </Button>
      </div>
    </div>
  );
}
