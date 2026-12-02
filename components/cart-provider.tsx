"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { z } from "zod";

const CartLineSchema = z.object({
  key: z.string(),
  productId: z.string(),
  slug: z.string(),
  name: z.string(),
  brand: z.string(),
  imageUrl: z.string().nullable(),
  color: z.string().nullable().optional(),
  price: z.number().finite().nonnegative(),
  sizeId: z.string(),
  size: z.string(),
  stock: z.number().int().positive(),
  quantity: z.number().int().positive(),
});

export type CartLine = z.infer<typeof CartLineSchema>;
type CartLineInput = Omit<CartLine, "key" | "quantity">;

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  addItem: (line: CartLineInput) => { ok: boolean; message?: string };
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "forme-cart-v1";
const EMPTY_CART: CartLine[] = [];
const listeners = new Set<() => void>();
let cachedSerialized: string | null | undefined;
let cachedCart = EMPTY_CART;

function getSnapshot(): CartLine[] {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (serialized === cachedSerialized) return cachedCart;
    cachedSerialized = serialized;
    if (!serialized) {
      cachedCart = EMPTY_CART;
      return cachedCart;
    }

    const parsed = z.array(CartLineSchema).safeParse(JSON.parse(serialized));
    if (!parsed.success) {
      console.error("A sacola salva contém dados inválidos e não pôde ser recuperada.");
      localStorage.removeItem(STORAGE_KEY);
      cachedSerialized = null;
      cachedCart = EMPTY_CART;
      return cachedCart;
    }

    cachedCart = parsed.data;
    return cachedCart;
  } catch (error) {
    console.error("Não foi possível carregar a sacola salva.", error);
    return EMPTY_CART;
  }
}

function getServerSnapshot() {
  return EMPTY_CART;
}

function notifySubscribers() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function saveCart(items: CartLine[]) {
  try {
    const serialized = JSON.stringify(items);
    localStorage.setItem(STORAGE_KEY, serialized);
    cachedSerialized = serialized;
    cachedCart = items;
    notifySubscribers();
    return true;
  } catch (error) {
    console.error("Não foi possível salvar a sacola neste navegador.", error);
    return false;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const clearCart = useCallback(() => {
    saveCart(EMPTY_CART);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      clearCart,
      addItem(line) {
        const key = `${line.productId}:${line.sizeId}${line.color ? `:${line.color}` : ""}`;
        const current = getSnapshot();
        const existing = current.find((item) => item.key === key);
        const reserved = current
          .filter(
            (item) =>
              item.productId === line.productId && item.sizeId === line.sizeId,
          )
          .reduce((sum, item) => sum + item.quantity, 0);
        if (reserved >= line.stock) {
          return { ok: false, message: "Você já adicionou todo o estoque disponível." };
        }

        const next = existing
          ? current.map((item) =>
              item.key === key
                ? { ...item, quantity: Math.min(item.quantity + 1, line.stock) }
                : item,
            )
          : [...current, { ...line, key, quantity: 1 }];

        return saveCart(next)
          ? { ok: true }
          : { ok: false, message: "Não foi possível salvar a sacola neste navegador." };
      },
      updateQuantity(key, quantity) {
        const current = getSnapshot();
        const item = current.find((line) => line.key === key);
        if (!item) return;

        const reservedByOthers = current
          .filter(
            (line) =>
              line.key !== key &&
              line.productId === item.productId &&
              line.sizeId === item.sizeId,
          )
          .reduce((sum, line) => sum + line.quantity, 0);
        const maximum = Math.max(0, item.stock - reservedByOthers);
        const next =
          maximum === 0
            ? current.filter((line) => line.key !== key)
            : current.map((line) =>
                line.key === key
                  ? {
                      ...line,
                      quantity: Math.max(
                        1,
                        Math.min(maximum, Math.floor(quantity)),
                      ),
                    }
                  : line,
              );
        saveCart(next);
      },
      removeItem(key) {
        saveCart(getSnapshot().filter((item) => item.key !== key));
      },
    }),
    [clearCart, items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("useCart precisa ser usado dentro de CartProvider.");
  }
  return value;
}
