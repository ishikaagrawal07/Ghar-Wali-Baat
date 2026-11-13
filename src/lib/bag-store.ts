// Tiny external store for the shopping bag + wishlist, persisted to localStorage.
// Read it through useSyncExternalStore (see useBag in ./shop-context) so SSR and hydration stay consistent.

export type BagState = {
  cart: Record<string, number>; // slug -> quantity
  wishlist: string[];
};

const KEY = "gwb-bag-v1";
const EMPTY: BagState = { cart: {}, wishlist: [] };

let state: BagState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    // storage unavailable (private mode etc.) — fall back to in-memory
  }
}

function update(fn: (s: BagState) => BagState) {
  load();
  state = fn(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

export const bagStore = {
  subscribe(listener: () => void) {
    load();
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => state,
  getServerSnapshot: () => EMPTY,

  add(slug: string, qty = 1) {
    update((s) => ({ ...s, cart: { ...s.cart, [slug]: Math.min(99, (s.cart[slug] ?? 0) + qty) } }));
  },
  setQty(slug: string, qty: number) {
    update((s) => {
      const cart = { ...s.cart };
      if (qty <= 0) delete cart[slug];
      else cart[slug] = Math.min(99, qty);
      return { ...s, cart };
    });
  },
  toggleWish(slug: string) {
    update((s) => ({
      ...s,
      wishlist: s.wishlist.includes(slug)
        ? s.wishlist.filter((w) => w !== slug)
        : [...s.wishlist, slug],
    }));
  },
};
