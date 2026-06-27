"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, User, Phone, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/lib/cart-context";
import type { CartItem } from "@/lib/types";

const schema = z
  .object({
    name: z.string().min(2, "Please enter your name"),
    phone: z.string().min(8, "Please enter a valid phone number"),
    type: z.enum(["delivery", "pickup"]),
    address: z.string().optional(),
    notes: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (val.type === "delivery" && (!val.address || val.address.trim().length < 5)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please enter a delivery address",
        path: ["address"],
      });
    }
  });

type FormValues = z.infer<typeof schema>;

interface ConfirmedOrder {
  name: string;
  phone: string;
  type: "delivery" | "pickup";
  address?: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
}

function OrderSummary({ order, onNew }: { order: ConfirmedOrder; onNew: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-sm border border-[#C9A24B]/40 bg-[#161210] p-8 text-center"
    >
      <CheckCircle2 className="mx-auto h-12 w-12 text-[#C9A24B]" />
      <h3 className="mt-4 font-heading text-2xl font-semibold text-[#F2EDE4]">
        Order Confirmed!
      </h3>
      <p className="mt-2 text-sm text-[#B8B0A2]">
        Thank you, {order.name.split(" ")[0]}. We&apos;ll prepare your order right away.
      </p>

      <div className="mt-8 rounded-sm border border-[#2E2520] bg-[#1E1916] p-5 text-left space-y-4">
        <div className="flex items-center gap-3">
          <Clock className="h-4 w-4 text-[#C9A24B]/60" />
          <span className="text-sm text-[#F2EDE4]">
            Estimated {order.type === "delivery" ? "delivery" : "pickup"}: <strong>45–60 minutes</strong>
          </span>
        </div>
        {order.type === "delivery" && order.address && (
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]/60" />
            <span className="text-sm text-[#F2EDE4]">{order.address}</span>
          </div>
        )}
        {order.type === "pickup" && (
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]/60" />
            <span className="text-sm text-[#F2EDE4]">Pickup at 3 Jalan Ceylon, Bukit Ceylon, KL</span>
          </div>
        )}
        <div className="border-t border-[#2E2520] pt-4 space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-[#B8B0A2] mb-2">Order Summary</p>
          {order.items.map(({ item, quantity }) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-[#B8B0A2]">{item.name} × {quantity}</span>
              <span className="text-[#F2EDE4]">RM{(item.price * quantity).toFixed(0)}</span>
            </div>
          ))}
          <div className="flex justify-between text-sm border-t border-[#2E2520] pt-2 mt-2">
            <span className="font-medium text-[#F2EDE4]">Subtotal</span>
            <span className="font-semibold text-[#C9A24B]">RM{order.subtotal.toFixed(0)}</span>
          </div>
        </div>
      </div>

      <button
        onClick={onNew}
        className="mt-6 text-xs uppercase tracking-widest text-[#B8B0A2] underline underline-offset-4 hover:text-[#C9A24B] transition-colors"
      >
        Place another order
      </button>
    </motion.div>
  );
}

interface CheckoutFormProps {
  onBack: () => void;
}

export default function CheckoutForm({ onBack }: CheckoutFormProps) {
  const { items, subtotal, clear } = useCart();
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { type: "pickup" },
  });

  const orderType = watch("type");

  async function onSubmit(data: FormValues) {
    // TODO: wire up to real order management / payment provider
    await new Promise((r) => setTimeout(r, 1000));
    setConfirmed({ ...data, items: [...items], subtotal });
    clear();
  }

  function handleNew() {
    reset();
    setConfirmed(null);
    onBack();
  }

  return (
    <AnimatePresence mode="wait">
      {confirmed ? (
        <OrderSummary key="confirmed" order={confirmed} onNew={handleNew} />
      ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
        >
          {/* Mini cart summary */}
          <div className="mb-6 rounded-sm border border-[#2E2520] bg-[#1E1916] p-4 space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-[#B8B0A2] mb-3">Order Summary</p>
            {items.map(({ item, quantity }) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-[#B8B0A2] line-clamp-1">{item.name} × {quantity}</span>
                <span className="text-[#F2EDE4] shrink-0">RM{(item.price * quantity).toFixed(0)}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm border-t border-[#2E2520] pt-2">
              <span className="font-medium text-[#F2EDE4]">Subtotal</span>
              <span className="font-semibold text-[#C9A24B]">RM{subtotal.toFixed(0)}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="checkout-name">Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8B0A2]/50 pointer-events-none" />
                  <Input
                    id="checkout-name"
                    className="pl-9"
                    placeholder="Your name"
                    {...register("name")}
                    aria-invalid={!!errors.name}
                  />
                </div>
                {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="checkout-phone">Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8B0A2]/50 pointer-events-none" />
                  <Input
                    id="checkout-phone"
                    type="tel"
                    className="pl-9"
                    placeholder="+60 12-345 6789"
                    {...register("phone")}
                    aria-invalid={!!errors.phone}
                  />
                </div>
                {errors.phone && <p className="text-xs text-red-400">{errors.phone.message}</p>}
              </div>
            </div>

            {/* Delivery / Pickup toggle */}
            <div className="space-y-2">
              <Label>Order Type</Label>
              <div className="grid grid-cols-2 gap-3">
                {(["pickup", "delivery"] as const).map((t) => (
                  <label
                    key={t}
                    className={[
                      "flex cursor-pointer items-center justify-center rounded-sm border py-3 text-xs font-medium uppercase tracking-widest transition-all",
                      orderType === t
                        ? "border-[#C9A24B] bg-[#C9A24B]/10 text-[#C9A24B]"
                        : "border-[#2E2520] text-[#B8B0A2] hover:border-[#B8B0A2]",
                    ].join(" ")}
                  >
                    <input
                      type="radio"
                      value={t}
                      className="sr-only"
                      {...register("type")}
                    />
                    {t === "pickup" ? "Pickup" : "Delivery"}
                  </label>
                ))}
              </div>
            </div>

            {/* Conditional address */}
            {orderType === "delivery" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2 overflow-hidden"
              >
                <Label htmlFor="address">Delivery Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-[#B8B0A2]/50 pointer-events-none" />
                  <Textarea
                    id="address"
                    className="pl-9 min-h-[72px]"
                    placeholder="Unit/block, street, postcode, city"
                    {...register("address")}
                    aria-invalid={!!errors.address}
                  />
                </div>
                {errors.address && (
                  <p className="text-xs text-red-400">{errors.address.message}</p>
                )}
              </motion.div>
            )}

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Special Instructions</Label>
              <Textarea
                id="notes"
                placeholder="Allergies, spice level, packaging notes…"
                className="min-h-[72px]"
                {...register("notes")}
              />
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting || items.length === 0}
                className="h-11 w-full rounded-sm bg-[#C9A24B] text-xs font-semibold uppercase tracking-widest text-[#0F0D0B] transition-all hover:bg-[#A07C2F] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
              >
                {isSubmitting ? "Placing Order…" : `Place Order · RM${subtotal.toFixed(0)}`}
              </button>
              <button
                type="button"
                onClick={onBack}
                className="text-xs uppercase tracking-widest text-[#B8B0A2] hover:text-[#F2EDE4] transition-colors"
              >
                ← Back to Menu
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
