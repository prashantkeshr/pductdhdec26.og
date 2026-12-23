"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import ProductDetail from "./ProductDetail";

export interface DrawerItem {
  product: Product;
  /** Opened from its card, so the icon travels from there. */
  fromCard: boolean;
}

interface Props {
  item: DrawerItem | null;
  onClose: () => void;
  onCloseAutoFocus: (e: Event) => void;
}

export default function AppDetailDrawer({ item, onClose, onCloseAutoFocus }: Props) {
  // Keeps the content in place while the drawer fades out.
  const [shown, setShown] = useState(item);
  if (item && (item.product !== shown?.product || item.fromCard !== shown.fromCard)) setShown(item);

  return (
    <Dialog.Root open={item !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-scrim fixed inset-0 z-50" />
        {shown && (
          <Dialog.Content asChild onCloseAutoFocus={onCloseAutoFocus}>
            {/* layoutRoot: tells framer this box is fixed, so page scroll does not skew the icon's path. */}
            <motion.div layoutRoot className="drawer fixed inset-y-0 right-0 z-50 flex w-full flex-col sm:max-w-[520px]">
              {/* The panel slides on its own layer; a transform on an ancestor would move the icon's target. */}
              <div aria-hidden="true" className="drawer-panel absolute inset-0 border-l border-outline-variant bg-surface-mid" />
              <ProductDetail product={shown.product} variant="drawer" onNavigate={onClose}
                iconLayoutId={shown.fromCard ? `icon-${shown.product.slug}` : undefined} />
            </motion.div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
