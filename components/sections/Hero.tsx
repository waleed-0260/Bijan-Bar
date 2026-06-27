"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "@/components/motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[640px] overflow-hidden"
    >
      {/* Parallax image */}
      <motion.div
        className="absolute inset-0 scale-110"
        style={{ y: imgY }}
      >
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=90"
          alt="Bijan Bar & Restaurant — fine Malay dining interior"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0F0D0B]" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative flex h-full flex-col items-center justify-center px-6 text-center"
        style={{ opacity }}
      >
        <FadeIn delay={0.1}>
          <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
            Est. 2003 · Jalan Ceylon, Kuala Lumpur
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <h1 className="mt-5 font-heading text-6xl font-bold leading-none tracking-tight text-[#F2EDE4] sm:text-7xl lg:text-8xl">
            Bijan
          </h1>
          <p className="mt-3 font-heading text-xl italic font-light tracking-wide text-[#F2EDE4]/80 sm:text-2xl">
            Bar &amp; Restaurant
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="mt-4 flex items-center gap-4">
            <span className="h-px w-12 bg-[#C9A24B]/60" />
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A24B]">
              Fine Malay Cuisine Since 2003
            </p>
            <span className="h-px w-12 bg-[#C9A24B]/60" />
          </div>
        </FadeIn>

        <FadeIn delay={0.7}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Link
              href="/reserve"
              className="inline-flex h-11 items-center rounded-sm bg-[#C9A24B] px-7 text-xs font-semibold uppercase tracking-widest text-[#0F0D0B] transition-all hover:bg-[#A07C2F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0D0B]"
            >
              Reserve a Table
            </Link>
            <Link
              href="/menu"
              className="inline-flex h-11 items-center rounded-sm border border-[#F2EDE4]/30 px-7 text-xs font-medium uppercase tracking-widest text-[#F2EDE4] transition-all hover:border-[#C9A24B] hover:text-[#C9A24B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
            >
              View Menu
            </Link>
          </div>
        </FadeIn>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity }}
      >
        <p className="text-[9px] uppercase tracking-[0.3em] text-[#B8B0A2]">Scroll</p>
        <motion.div
          className="h-8 w-px bg-gradient-to-b from-[#C9A24B] to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
