import { MobileSidebar } from "./mobile-sidebar";
import { NewCollectionDialog } from "./new-collection-dialog";
import { NewItemDialog } from "./new-item-dialog";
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
        <NewItemDialog />
        <NewCollectionDialog />
      </div>
    </div>
  );
}
