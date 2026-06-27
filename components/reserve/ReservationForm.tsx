"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, CalendarDays, Users, MapPin, Phone, Mail, User, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  partySize: z.string().min(1, "Please select party size"),
  seating: z.enum(["Main Dining", "Private Room", "Bar"]),
  requests: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const timeSlots = [
  "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM",
  "9:30 PM", "10:00 PM",
];

const partySizes = Array.from({ length: 15 }, (_, i) => i + 1);

function FieldWrapper({ children, label, htmlFor, error }: {
  children: React.ReactNode;
  label: string;
  htmlFor: string;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

function SuccessCard({ data, onReset }: {
  data: FormValues;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-sm border border-[#C9A24B]/40 bg-[#161210] p-8 text-center"
    >
      <CheckCircle2 className="mx-auto h-12 w-12 text-[#C9A24B]" />
      <h3 className="mt-4 font-heading text-2xl font-semibold text-[#F2EDE4]">
        Reservation Requested
      </h3>
      <p className="mt-2 text-sm text-[#B8B0A2]">
        We&apos;ll confirm your booking via email within 24 hours. Thank you, {data.name.split(" ")[0]}.
      </p>

      <div className="mt-8 rounded-sm border border-[#2E2520] bg-[#1E1916] p-5 text-left space-y-3">
        {[
          { icon: User, label: "Guest", value: data.name },
          { icon: Mail, label: "Email", value: data.email },
          { icon: Phone, label: "Phone", value: data.phone },
          { icon: CalendarDays, label: "Date", value: data.date },
          { icon: Clock, label: "Time", value: data.time },
          { icon: Users, label: "Party", value: `${data.partySize} guest${Number(data.partySize) > 1 ? "s" : ""}` },
          { icon: MapPin, label: "Seating", value: data.seating },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon className="h-4 w-4 shrink-0 text-[#C9A24B]/60" />
            <span className="text-xs uppercase tracking-widest text-[#B8B0A2] w-14 shrink-0">{label}</span>
            <span className="text-sm text-[#F2EDE4]">{value}</span>
          </div>
        ))}
        {data.requests && (
          <div className="flex items-start gap-3 pt-1 border-t border-[#2E2520]">
            <span className="text-xs uppercase tracking-widest text-[#B8B0A2] w-14 shrink-0 mt-0.5">Requests</span>
            <span className="text-sm text-[#F2EDE4]">{data.requests}</span>
          </div>
        )}
      </div>

      <button
        onClick={onReset}
        className="mt-6 text-xs uppercase tracking-widest text-[#B8B0A2] underline underline-offset-4 hover:text-[#C9A24B] transition-colors"
      >
        Make another reservation
      </button>
    </motion.div>
  );
}

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { seating: "Main Dining" },
  });

  const seating = watch("seating");

  async function onSubmit(data: FormValues) {
    // TODO: wire up to real reservations backend
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(data);
  }

  function handleReset() {
    reset();
    setSubmitted(null);
  }

  // Compute tomorrow's date as the minimum
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <SuccessCard key="success" data={submitted} onReset={handleReset} />
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6"
        >
          {/* Name + Email */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FieldWrapper label="Full Name" htmlFor="name" error={errors.name?.message}>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8B0A2]/50 pointer-events-none" />
                <Input
                  id="name"
                  autoComplete="name"
                  className="pl-9"
                  placeholder="Ahmad bin Ismail"
                  {...register("name")}
                  aria-invalid={!!errors.name}
                />
              </div>
            </FieldWrapper>

            <FieldWrapper label="Email Address" htmlFor="email" error={errors.email?.message}>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8B0A2]/50 pointer-events-none" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className="pl-9"
                  placeholder="ahmad@example.com"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                />
              </div>
            </FieldWrapper>
          </div>

          {/* Phone */}
          <FieldWrapper label="Phone Number" htmlFor="phone" error={errors.phone?.message}>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8B0A2]/50 pointer-events-none" />
              <Input
                id="phone"
                type="tel"
                autoComplete="tel"
                className="pl-9"
                placeholder="+60 12-345 6789"
                {...register("phone")}
                aria-invalid={!!errors.phone}
              />
            </div>
          </FieldWrapper>

          {/* Date + Time */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FieldWrapper label="Date" htmlFor="date" error={errors.date?.message}>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B8B0A2]/50 pointer-events-none" />
                <Input
                  id="date"
                  type="date"
                  min={minDate}
                  className="pl-9 [color-scheme:dark]"
                  {...register("date")}
                  aria-invalid={!!errors.date}
                />
              </div>
            </FieldWrapper>

            <FieldWrapper label="Time" htmlFor="time" error={errors.time?.message}>
              <Select onValueChange={(v) => setValue("time", v, { shouldValidate: true })}>
                <SelectTrigger id="time" aria-invalid={!!errors.time}>
                  <Clock className="h-4 w-4 text-[#B8B0A2]/50 mr-2" />
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.time && <p className="text-xs text-red-400">{errors.time.message}</p>}
            </FieldWrapper>
          </div>

          {/* Party size + Seating */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FieldWrapper label="Party Size" htmlFor="partySize" error={errors.partySize?.message}>
              <Select onValueChange={(v) => setValue("partySize", v, { shouldValidate: true })}>
                <SelectTrigger id="partySize" aria-invalid={!!errors.partySize}>
                  <Users className="h-4 w-4 text-[#B8B0A2]/50 mr-2" />
                  <SelectValue placeholder="Number of guests" />
                </SelectTrigger>
                <SelectContent>
                  {partySizes.map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.partySize && <p className="text-xs text-red-400">{errors.partySize.message}</p>}
            </FieldWrapper>

            <FieldWrapper label="Seating Preference" htmlFor="seating" error={errors.seating?.message}>
              <Select
                defaultValue="Main Dining"
                onValueChange={(v) => setValue("seating", v as FormValues["seating"], { shouldValidate: true })}
              >
                <SelectTrigger id="seating">
                  <MapPin className="h-4 w-4 text-[#B8B0A2]/50 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Main Dining">Main Dining</SelectItem>
                  <SelectItem value="Private Room">Private Room (max 14)</SelectItem>
                  <SelectItem value="Bar">Bar</SelectItem>
                </SelectContent>
              </Select>
            </FieldWrapper>
          </div>

          {/* Special requests */}
          <FieldWrapper label="Special Requests" htmlFor="requests">
            <Textarea
              id="requests"
              placeholder="Dietary requirements, celebrations, accessibility needs…"
              className="min-h-[90px]"
              {...register("requests")}
            />
          </FieldWrapper>

          {/* Context note */}
          <p className="text-[11px] text-[#B8B0A2]/70 leading-5">
            Dinner service opens at <strong className="text-[#B8B0A2]">4:30 PM</strong>. We&apos;ll confirm
            your reservation by email within 24 hours. For same-day bookings please call us directly
            at <a href="tel:+60320317574" className="text-[#C9A24B] hover:underline">+603 2031 7574</a>.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 rounded-sm bg-[#C9A24B] text-xs font-semibold uppercase tracking-widest text-[#0F0D0B] transition-all hover:bg-[#A07C2F] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0D0B]"
          >
            {isSubmitting ? "Sending…" : "Request Reservation"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
