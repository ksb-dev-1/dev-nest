"use client";

import { useState } from "react";

import { FolderPlus } from "lucide-react";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import { Button } from "../ui/button";
import { NewCollectionForm } from "./new-collection-form";

export function NewCollectionDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="secondary" aria-label="New Collection" />}
      >
        <FolderPlus />
        <span className="hidden md:inline">New Collection</span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <NewCollectionForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
