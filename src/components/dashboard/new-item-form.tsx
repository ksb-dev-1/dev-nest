"use client";

import type { SubmitEvent } from "react";

import { Button } from "../ui/button";
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

type NewItemFormProps = {
  onSuccess: () => void;
};

export function NewItemForm({ onSuccess }: NewItemFormProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: save the item, then close the dialog
    onSuccess();
  }

  return (
    <form className="grid gap-6" onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>New item</DialogTitle>
        <DialogDescription>
          Add a snippet, prompt, command, note, link, file or image.
        </DialogDescription>
      </DialogHeader>
      New Item Form
      <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button type="submit">Save</Button>
      </DialogFooter>
    </form>
  );
}
