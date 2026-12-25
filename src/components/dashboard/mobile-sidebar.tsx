"use client";

import { useState } from "react";
import type { MouseEvent, ReactNode } from "react";

import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileSidebar({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a")) {
      setOpen(false);
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            size="icon"
            variant="secondary"
            className="md:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </Button>
        }
      />
      <SheetContent side="left" className="data-[side=left]:w-64">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Browse your items and manage your account.
        </SheetDescription>
        <div
          className="flex flex-1 flex-col overflow-hidden"
          onClick={handleClick}
        >
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
