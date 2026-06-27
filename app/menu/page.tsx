import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MenuPageClient from "./MenuPageClient";

export const metadata: Metadata = {
  title: "Menu | Bijan Bar & Restaurant",
  description:
    "Explore Bijan's full menu of fine Malay cuisine — appetizers, mains, grilled specialties, desserts, and a curated wine list. Halal certified.",
};

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative pt-32 pb-14 lg:pt-44 lg:pb-18 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
              alt="Bijan signature dishes"
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/70 to-[#0F0D0B]" />
          </div>
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
              Fine Malay Cuisine
            </p>
            <h1 className="mt-4 font-heading text-5xl font-bold text-[#F2EDE4] lg:text-6xl">
              Our Menu
            </h1>
            <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
            <p className="mt-5 mx-auto max-w-md text-sm leading-7 text-[#B8B0A2]">
              All meat is halal. Set menus from RM390++ per person — enquire with our team.
              Prices subject to 10% service charge &amp; 6% SST.
            </p>
          </div>
        </section>

        {/* Menu tabs (client component) */}
        <MenuPageClient />

        {/* Reservation nudge */}
        <section className="border-t border-[#2E2520] py-16 text-center">
          <p className="text-sm text-[#B8B0A2]">
            Ready to dine?{" "}
            <Link
              href="/reserve"
              className="text-[#C9A24B] underline underline-offset-4 hover:text-[#A07C2F] transition-colors"
            >
              Reserve your table
            </Link>{" "}
            or{" "}
            <Link
              href="/order"
              className="text-[#C9A24B] underline underline-offset-4 hover:text-[#A07C2F] transition-colors"
            >
              order online
            </Link>
            .
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
