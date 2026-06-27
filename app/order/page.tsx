import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FadeInWhenVisible } from "@/components/motion";
import OrderPageClient from "./OrderPageClient";

export const metadata: Metadata = {
  title: "Order Online | Bijan Bar & Restaurant",
  description:
    "Order Bijan's fine Malay cuisine for pickup or delivery. Rendang Tok, Satay, Otak-Otak and more — delivered to your door.",
};

export default function OrderPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative pt-32 pb-12 lg:pt-44 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=1920&q=80"
              alt="Bijan signature dishes for order"
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/60 to-[#0F0D0B]" />
          </div>
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
            <FadeInWhenVisible>
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
                Order Online
              </p>
              <h1 className="mt-4 font-heading text-5xl font-bold text-[#F2EDE4] lg:text-6xl">
                Order &amp; Collect
              </h1>
              <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
              <p className="mt-5 mx-auto max-w-md text-sm leading-7 text-[#B8B0A2]">
                Select your dishes, choose delivery or pickup, and we&apos;ll have your
                Bijan favourites ready in 45–60 minutes.
              </p>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* Order client (menu + cart) */}
        <OrderPageClient />
      </main>
      <Footer />
    </>
  );
}
