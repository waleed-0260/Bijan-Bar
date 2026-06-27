import Image from "next/image";
import Link from "next/link";
import { FadeInWhenVisible } from "@/components/motion";

export default function ReserveCTA() {
  return (
    <section className="relative overflow-hidden py-28 lg:py-40">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Bijan restaurant candlelit tables"
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0D0B] via-[#0F0D0B]/80 to-[#0F0D0B]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <FadeInWhenVisible>
          <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
            Experience Bijan
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-[#F2EDE4] lg:text-5xl">
            Reserve Your Table
          </h2>
          <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
          <p className="mt-6 text-sm leading-7 text-[#B8B0A2]">
            Dinner service opens at 4:30 PM daily. We recommend reservations, especially
            for weekends and festive seasons. Private dining room available for groups of
            up to 14.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/reserve"
              className="inline-flex h-11 items-center rounded-sm bg-[#C9A24B] px-8 text-xs font-semibold uppercase tracking-widest text-[#0F0D0B] transition-all hover:bg-[#A07C2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0D0B]"
            >
              Book Online
            </Link>
            <a
              href="tel:+60320317574"
              className="inline-flex h-11 items-center rounded-sm border border-[#F2EDE4]/30 px-8 text-xs font-medium uppercase tracking-widest text-[#F2EDE4] transition-all hover:border-[#C9A24B] hover:text-[#C9A24B]"
            >
              Call +603 2031 7574
            </a>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
