import { create } from "zustand";
import { persist } from "zustand/middleware";
import { WishlistItem } from "@/types";

interface WishlistStore {
  items: WishlistItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (productId) => {
        if (!get().isWishlisted(productId)) {
          set({
            items: [
              ...get().items,
              { productId, addedAt: new Date().toISOString() },
            ],
          });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((i) => i.productId !== productId) });
      },

      toggleItem: (productId) => {
        if (get().isWishlisted(productId)) {
          get().removeItem(productId);
        } else {
          get().addItem(productId);
        }
      },

      isWishlisted: (productId) =>
        get().items.some((i) => i.productId === productId),
    }),
    { name: "shopify-wishlist" }
  )
);
