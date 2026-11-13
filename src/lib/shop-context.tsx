"use client";

import { createContext, ReactNode, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "motion/react";
import { bagStore } from "./bag-store";

type Panel = "cart" | "search" | "menu" | null;

type UIState = {
  panel: Panel;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
  quickView: string | null;
  setQuickView: (slug: string | null) => void;
};

const UIContext = createContext<UIState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [quickView, setQuickView] = useState<string | null>(null);

  const value = useMemo<UIState>(
    () => ({
      panel,
      open: (p) => setPanel(p),
      close: () => setPanel(null),
      quickView,
      setQuickView,
    }),
    [panel, quickView]
  );

  return (
    <UIContext.Provider value={value}>
      {/* "user" = transform/layout animations are disabled for prefers-reduced-motion visitors */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <ShopProvider>");
  return ctx;
}

export function useBag() {
  const state = useSyncExternalStore(bagStore.subscribe, bagStore.getSnapshot, bagStore.getServerSnapshot);
  const count = Object.values(state.cart).reduce((n, q) => n + q, 0);
  return {
    cart: state.cart,
    wishlist: state.wishlist,
    count,
    add: bagStore.add,
    setQty: bagStore.setQty,
    toggleWish: bagStore.toggleWish,
    isWished: (slug: string) => state.wishlist.includes(slug),
  };
}
