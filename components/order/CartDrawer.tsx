"use client";

import { ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, onOpenChange, onCheckout }: CartDrawerProps) {
  const { items, subtotal, increment, decrement, remove } = useCart();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex flex-col w-80 sm:max-w-sm">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-heading text-[#F2EDE4]">
            <ShoppingBag className="h-5 w-5 text-[#C9A24B]" />
            Your Order
          </SheetTitle>
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <ShoppingBag className="h-10 w-10 text-[#2E2520] mb-3" />
              <p className="text-sm text-[#B8B0A2]">Your order is empty</p>
              <p className="text-xs text-[#B8B0A2]/60 mt-1">Add dishes from the menu below</p>
            </div>
          ) : (
            items.map(({ item, quantity }) => (
              <div key={item.id} className="flex gap-3">
                {item.image && (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                )}
                <div className="flex flex-1 min-w-0 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-[#F2EDE4] leading-tight line-clamp-1">
                      {item.name}
                    </p>
                    <button
                      onClick={() => remove(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="shrink-0 text-[#B8B0A2]/50 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    {/* Stepper */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => decrement(item.id)}
                        aria-label="Decrease quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-sm border border-[#2E2520] text-[#B8B0A2] hover:border-[#C9A24B] hover:text-[#C9A24B] transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-sm text-[#F2EDE4]">{quantity}</span>
                      <button
                        onClick={() => increment(item.id)}
                        aria-label="Increase quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-sm border border-[#2E2520] text-[#B8B0A2] hover:border-[#C9A24B] hover:text-[#C9A24B] transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-[#C9A24B]">
                      RM{(item.price * quantity).toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <SheetFooter className="flex-col gap-3">
            <div className="flex justify-between text-sm">
              <span className="text-[#B8B0A2]">Subtotal</span>
              <span className="font-semibold text-[#F2EDE4]">RM{subtotal.toFixed(0)}</span>
            </div>
            <p className="text-[10px] text-[#B8B0A2]/60">
              Excludes 10% service charge &amp; 6% SST
            </p>
            <button
              onClick={() => { onOpenChange(false); onCheckout(); }}
              className="w-full h-10 rounded-sm bg-[#C9A24B] text-xs font-semibold uppercase tracking-widest text-[#0F0D0B] transition-all hover:bg-[#A07C2F]"
            >
              Proceed to Checkout
            </button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
