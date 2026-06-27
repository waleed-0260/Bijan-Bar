import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FadeInWhenVisible } from "@/components/motion";
import ReservationForm from "@/components/reserve/ReservationForm";

export const metadata: Metadata = {
  title: "Reserve a Table | Bijan Bar & Restaurant",
  description:
    "Reserve your table at Bijan Bar & Restaurant. Fine Malay dining in Kuala Lumpur. Dinner from 4:30 PM daily.",
};

const infoCards = [
  {
    icon: Clock,
    title: "Opening Hours",
    lines: ["Mon – Fri: 4:30 PM – 11:00 PM", "Sat – Sun: 12:00 PM – 11:00 PM"],
  },
  {
    icon: MapPin,
    title: "Location",
    lines: ["3 Jalan Ceylon", "Bukit Ceylon, 50200 KL"],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+603 2031 7574"],
  },
];

export default function ReservePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative pt-32 pb-12 lg:pt-44 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
              alt="Bijan dining room"
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/60 to-[#0F0D0B]" />
          </div>
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
            <FadeInWhenVisible>
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
                Reservations
              </p>
              <h1 className="mt-4 font-heading text-5xl font-bold text-[#F2EDE4] lg:text-6xl">
                Reserve a Table
              </h1>
              <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
              <p className="mt-5 mx-auto max-w-md text-sm leading-7 text-[#B8B0A2]">
                We strongly recommend reservations, especially for weekends and festive seasons.
                Confirmation will be sent within 24 hours.
              </p>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* Main content */}
        <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Left: info cards */}
            <div className="space-y-5">
              {infoCards.map(({ icon: Icon, title, lines }) => (
                <FadeInWhenVisible
                  key={title}
                  className="rounded-sm border border-[#2E2520] bg-[#161210] p-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#C9A24B]/30 bg-[#C9A24B]/10">
                      <Icon className="h-4 w-4 text-[#C9A24B]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-widest text-[#C9A24B]">
                        {title}
                      </p>
                      {lines.map((line) => (
                        <p key={line} className="mt-0.5 text-sm text-[#B8B0A2]">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </FadeInWhenVisible>
              ))}

              <FadeInWhenVisible
                delay={0.2}
                className="rounded-sm border border-[#2E2520] bg-[#161210] p-5"
              >
                <p className="text-[10px] font-medium uppercase tracking-widest text-[#C9A24B] mb-2">
                  Private Dining
                </p>
                <p className="text-sm leading-6 text-[#B8B0A2]">
                  Our private room accommodates up to 14 guests — ideal for corporate
                  dinners, celebrations, and festive gatherings. Contact us to arrange.
                </p>
              </FadeInWhenVisible>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-2">
              <FadeInWhenVisible
                delay={0.15}
                className="rounded-sm border border-[#2E2520] bg-[#161210] p-6 lg:p-8"
              >
                <h2 className="font-heading text-xl font-semibold text-[#F2EDE4] mb-6">
                  Booking Details
                </h2>
                <ReservationForm />
              </FadeInWhenVisible>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
