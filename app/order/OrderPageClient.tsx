"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import MenuItemRow from "@/components/menu/MenuItemRow";
import CartDrawer from "@/components/order/CartDrawer";
import CheckoutForm from "@/components/order/CheckoutForm";
import { CartProvider, useCart } from "@/lib/cart-context";
import { menuCategories } from "@/lib/data/menu";
import type { MenuItem } from "@/lib/types";

function CartFab({ onClick }: { onClick: () => void }) {
  const { totalItems } = useCart();
  return (
    <button
      onClick={onClick}
      aria-label={`Open cart (${totalItems} items)`}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[#C9A24B] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#0F0D0B] shadow-lg shadow-black/40 transition-all hover:bg-[#A07C2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
    >
      <ShoppingBag className="h-4 w-4" />
      {totalItems > 0 && (
        <span className="font-bold">{totalItems}</span>
      )}
      <span>{totalItems === 0 ? "Cart" : "View Order"}</span>
    </button>
  );
}

function OrderMenuView({ onCheckout }: { onCheckout: () => void }) {
  const [cartOpen, setCartOpen] = useState(false);
  const { add } = useCart();

  function handleAdd(item: MenuItem) {
    add(item);
  }

  return (
    <>
      {/* Menu tabs */}
      <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8 pb-24">
        <Tabs defaultValue={menuCategories[0].id}>
          <div className="overflow-x-auto pb-px">
            <TabsList className="w-max min-w-full">
              {menuCategories.map((cat) => (
                <TabsTrigger key={cat.id} value={cat.id}>
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {menuCategories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <header className="mb-8">
                    <h2 className="font-heading text-2xl font-semibold text-[#F2EDE4]">
                      {cat.label}
                    </h2>
                    <p className="mt-0.5 text-xs italic text-[#B8B0A2]">{cat.malay}</p>
                    <div className="mt-3 h-px w-10 bg-[#C9A24B]" />
                  </header>
                  <div>
                    {cat.items.map((item) => (
                      <MenuItemRow
                        key={item.id}
                        item={item}
                        onAdd={handleAdd}
                        showAdd
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Cart drawer */}
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        onCheckout={onCheckout}
      />

      {/* Floating cart button */}
      <CartFab onClick={() => setCartOpen(true)} />
    </>
  );
}

export default function OrderPageClient() {
  const [view, setView] = useState<"menu" | "checkout">("menu");

  return (
    <CartProvider>
      <AnimatePresence mode="wait">
        {view === "menu" ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <OrderMenuView onCheckout={() => setView("checkout")} />
          </motion.div>
        ) : (
          <motion.div
            key="checkout"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl px-6 py-16 lg:px-8"
          >
            <h2 className="font-heading text-2xl font-semibold text-[#F2EDE4] mb-8">
              Checkout
            </h2>
            <CheckoutForm onBack={() => setView("menu")} />
          </motion.div>
        )}
      </AnimatePresence>
    </CartProvider>
  );
}
