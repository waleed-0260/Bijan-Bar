"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import MenuItemRow from "@/components/menu/MenuItemRow";
import { menuCategories } from "@/lib/data/menu";

export default function MenuPageClient() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
      <Tabs defaultValue={menuCategories[0].id}>
        {/* Tab bar — horizontal scroll on mobile */}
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Category header */}
                <header className="mb-8">
                  <h2 className="font-heading text-2xl font-semibold text-[#F2EDE4]">
                    {cat.label}
                  </h2>
                  <p className="mt-0.5 text-xs italic text-[#B8B0A2]">{cat.malay}</p>
                  <div className="mt-3 h-px w-10 bg-[#C9A24B]" />
                </header>

                {/* Item list */}
                <div>
                  {cat.items.map((item) => (
                    <MenuItemRow key={item.id} item={item} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </TabsContent>
        ))}
      </Tabs>

      {/* Menu footer note */}
      <div className="mt-10 rounded-sm border border-[#2E2520] bg-[#161210] p-5">
        <p className="text-xs text-[#B8B0A2] leading-6">
          <span className="font-medium uppercase tracking-widest text-[#C9A24B]">Please note · </span>
          All meats served at Bijan are halal certified. Prices shown are exclusive of 10%
          service charge and 6% SST. Menu items are subject to seasonal availability.
          Chef&apos;s Signature dishes are marked with{" "}
          <span className="text-[#C9A24B]">Chef&apos;s Signature</span>.
        </p>
      </div>
    </section>
  );
}
