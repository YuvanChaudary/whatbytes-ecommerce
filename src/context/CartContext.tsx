"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { getProductById } from "@/data/products";
import { CartItem, Product } from "@/types/product";

const CART_STORAGE_KEY = "whatbytes-ecommerce-cart-v1";
const CART_CHANGE_EVENT = "whatbytes-cart-updated";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isHydrated: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function subscribeToCart(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CART_STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CART_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CART_CHANGE_EVENT, callback);
  };
}

function getCartSnapshot(): string {
  if (typeof window === "undefined") {
    return "[]";
  }
  try {
    return window.localStorage.getItem(CART_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getCartServerSnapshot(): string {
  return "[]";
}

function subscribeHydration(): () => void {
  return () => {};
}

function parseStoredCart(rawJson: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const merged = new Map<string, CartItem>();
    for (const entry of parsed) {
      if (
        typeof entry === "object" &&
        entry !== null &&
        "product" in entry &&
        "quantity" in entry
      ) {
        const record = entry as { product?: { id?: unknown }; quantity?: unknown };
        const productId =
          typeof record.product?.id === "string" ? record.product.id : "";
        const catalogProduct = getProductById(productId);
        const rawQty = Number(record.quantity);

        if (catalogProduct && Number.isFinite(rawQty) && rawQty > 0) {
          const prevQty = merged.get(catalogProduct.id)?.quantity ?? 0;
          merged.set(catalogProduct.id, {
            product: catalogProduct,
            quantity: Math.min(99, prevQty + Math.floor(rawQty)),
          });
        }
      }
    }
    return Array.from(merged.values());
  } catch {
    return [];
  }
}

function writeCartToStorage(nextItems: CartItem[]): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    const serialized = nextItems.map((entry) => ({
      product: { id: entry.product.id },
      quantity: entry.quantity,
    }));
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    window.dispatchEvent(new Event(CART_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const rawCartJson = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getCartServerSnapshot
  );

  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const items = useMemo(() => parseStoredCart(rawCartJson), [rawCartJson]);

  const addItem = useCallback((product: Product, quantity = 1) => {
    const safeQuantity = Math.max(1, Math.floor(quantity));
    const current = parseStoredCart(getCartSnapshot());
    const existing = current.find((entry) => entry.product.id === product.id);

    const next = existing
      ? current.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: Math.min(99, entry.quantity + safeQuantity) }
            : entry
        )
      : [...current, { product, quantity: Math.min(99, safeQuantity) }];

    writeCartToStorage(next);
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = parseStoredCart(getCartSnapshot());
    const next = current.filter((entry) => entry.product.id !== productId);
    writeCartToStorage(next);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = parseStoredCart(getCartSnapshot());
    if (quantity <= 0) {
      writeCartToStorage(
        current.filter((entry) => entry.product.id !== productId)
      );
      return;
    }

    const clamped = Math.min(99, Math.floor(quantity));
    const next = current.map((entry) =>
      entry.product.id === productId ? { ...entry, quantity: clamped } : entry
    );
    writeCartToStorage(next);
  }, []);

  const clearCart = useCallback(() => {
    writeCartToStorage([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(() => {
    const subtotalCents = items.reduce(
      (sum, entry) =>
        sum + Math.round(entry.product.price * 100) * entry.quantity,
      0
    );
    return subtotalCents / 100;
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      isHydrated,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotal,
      isHydrated,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
