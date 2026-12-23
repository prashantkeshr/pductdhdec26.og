"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import { CATEGORY_LABELS } from "@/lib/products";
import { searchProducts } from "@/lib/select";
import AppIcon from "./AppIcon";

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect: (slug: string) => void;
  onCloseAutoFocus: (e: Event) => void;
}

/** Lives inside the dialog content, so every opening starts with an empty query. */
export function Results({ onSelect }: { onSelect: (slug: string) => void }) {
  const [query, setQuery] = useState("");
  const found = searchProducts(query);

  return (
    <div className="relative flex min-h-0 flex-col">
      {/* Filtering is ours; vim bindings off because they claim Ctrl+K. */}
      <Command label="Search products" shouldFilter={false} vimBindings={false} loop className="flex min-h-0 flex-col">
        <div className="flex items-center gap-3 border-b border-outline-variant pl-4 pr-16">
          <Search size={16} aria-hidden="true" className="shrink-0 text-on-surface-variant" />
          <Command.Input value={query} onValueChange={setQuery} placeholder="Search products"
            className="command-input h-14 min-w-0 flex-1 bg-transparent text-body-lg text-on-surface placeholder:text-on-surface-variant" />
        </div>
        <Command.List className="max-h-[min(24rem,55dvh)] overflow-y-auto overscroll-contain p-2">
          {found.length === 0 && (
            <p role="status" className="px-3 py-8 text-center text-body-md text-on-surface-variant">No product matches</p>
          )}
          {found.map((p) => (
            <Command.Item key={p.slug} value={p.slug} onSelect={() => onSelect(p.slug)}
              className="command-item flex cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-2.5">
              <AppIcon product={p} size={32} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-label-lg font-semibold text-on-surface">{p.name}</span>
                <span className="truncate text-label-sm text-on-surface-variant">{p.tagline}</span>
              </span>
              <span className="hidden shrink-0 font-mono text-mono-sm text-on-surface-variant sm:block">{CATEGORY_LABELS[p.category]}</span>
            </Command.Item>
          ))}
        </Command.List>
      </Command>
      {/* Outside Command, which would turn Enter on this button into opening the highlighted product. */}
      <Dialog.Close aria-label="Close search"
        className="absolute right-4 top-3.5 cursor-pointer rounded-md border border-outline-variant px-2 py-1 font-mono text-mono-sm text-on-surface-variant hover:text-on-surface">
        Esc
      </Dialog.Close>
    </div>
  );
}

export default function CommandMenu({ open, onClose, onSelect, onCloseAutoFocus }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-scrim fixed inset-0 z-50" />
        <Dialog.Content aria-describedby={undefined} onCloseAutoFocus={onCloseAutoFocus}
          className="command-menu fixed inset-x-4 top-4 z-50 mx-auto flex max-w-[640px] flex-col overflow-hidden rounded-2xl border border-outline-variant bg-surface-mid shadow-2xl sm:top-[12vh]">
          <Dialog.Title className="sr-only">Search products</Dialog.Title>
          <Results onSelect={onSelect} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
