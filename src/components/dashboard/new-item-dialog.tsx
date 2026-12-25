"use client";

import { Plus } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "../ui/button";

export function NewItemDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button aria-label="New Item" />}>
        <Plus />
        <span className="hidden md:inline">New Item</span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <form className="grid gap-6">
          <DialogHeader>
            <DialogTitle>New item</DialogTitle>
            <DialogDescription>
              Add a snippet, prompt, command, note, link, file or image.
            </DialogDescription>
          </DialogHeader>
          {children}
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
