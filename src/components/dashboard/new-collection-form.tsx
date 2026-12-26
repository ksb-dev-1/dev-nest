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

type NewCollectionFormProps = {
  onSuccess: () => void;
};

export function NewCollectionForm({ onSuccess }: NewCollectionFormProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: save the collection, then close the dialog
    onSuccess();
  }

  return (
    <form className="grid gap-6" onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>New Collection</DialogTitle>
        <DialogDescription>
          Create a new collection to organize your items.
        </DialogDescription>
      </DialogHeader>
      New Collection Form
      <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button type="submit">Save</Button>
      </DialogFooter>
    </form>
  );
}
