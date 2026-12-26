"use client";

import { useState } from "react";

import { Plus } from "lucide-react";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import { Button } from "../ui/button";
import { NewItemForm } from "./new-item-form";

export function NewItemDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button aria-label="New Item" />}>
        <Plus />
        <span className="hidden md:inline">New Item</span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <NewItemForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
