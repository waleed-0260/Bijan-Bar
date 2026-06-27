"use client";

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
} from "react";
import type { CartItem, MenuItem } from "@/lib/types";

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD"; item: MenuItem }
  | { type: "REMOVE"; id: string }
  | { type: "INCREMENT"; id: string }
  | { type: "DECREMENT"; id: string }
  | { type: "CLEAR" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((ci) => ci.item.id === action.item.id);
      if (existing) {
        return {
          items: state.items.map((ci) =>
            ci.item.id === action.item.id
              ? { ...ci, quantity: ci.quantity + 1 }
              : ci
          ),
        };
      }
      return { items: [...state.items, { item: action.item, quantity: 1 }] };
    }
    case "REMOVE":
      return { items: state.items.filter((ci) => ci.item.id !== action.id) };
    case "INCREMENT":
      return {
        items: state.items.map((ci) =>
          ci.item.id === action.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        ),
      };
    case "DECREMENT":
      return {
        items: state.items
          .map((ci) =>
            ci.item.id === action.id ? { ...ci, quantity: ci.quantity - 1 } : ci
          )
          .filter((ci) => ci.quantity > 0),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  add: (item: MenuItem) => void;
  remove: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const add = useCallback((item: MenuItem) => dispatch({ type: "ADD", item }), []);
  const remove = useCallback((id: string) => dispatch({ type: "REMOVE", id }), []);
  const increment = useCallback((id: string) => dispatch({ type: "INCREMENT", id }), []);
  const decrement = useCallback((id: string) => dispatch({ type: "DECREMENT", id }), []);
  const clear = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const totalItems = state.items.reduce((s, ci) => s + ci.quantity, 0);
  const subtotal = state.items.reduce(
    (s, ci) => s + ci.item.price * ci.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items: state.items, totalItems, subtotal, add, remove, increment, decrement, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
