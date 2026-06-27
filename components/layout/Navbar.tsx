"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/order", label: "Order" },
] as const;

export default function Navbar() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 60));
  }, [scrollY]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(15,13,11,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #2E2520" : "1px solid transparent",
      }}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-[0.12em] text-[#C9A24B] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
        >
          Bijan
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={[
                  "text-xs font-medium uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]",
                  pathname === href
                    ? "text-[#C9A24B]"
                    : "text-[#B8B0A2] hover:text-[#F2EDE4]",
                ].join(" ")}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/order"
            className="text-[#B8B0A2] hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded"
            aria-label="Order online"
          >
            <ShoppingBag className="h-5 w-5" />
          </Link>
          <Link
            href="/reserve"
            className="inline-flex h-9 items-center rounded-sm border border-[#C9A24B] px-4 text-xs font-medium uppercase tracking-widest text-[#C9A24B] transition-colors hover:bg-[#C9A24B] hover:text-[#0F0D0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
          >
            Reserve
          </Link>
        </div>

        {/* Mobile menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-[#B8B0A2] hover:text-[#F2EDE4] hover:bg-[#2E2520]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="font-heading text-lg tracking-[0.12em] text-[#C9A24B] uppercase">
                Bijan
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 p-6">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "py-3 text-sm font-medium uppercase tracking-widest transition-colors border-b border-[#2E2520]",
                    pathname === href
                      ? "text-[#C9A24B]"
                      : "text-[#B8B0A2] hover:text-[#F2EDE4]",
                  ].join(" ")}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/reserve"
                onClick={() => setMobileOpen(false)}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-sm border border-[#C9A24B] text-xs font-medium uppercase tracking-widest text-[#C9A24B] transition-colors hover:bg-[#C9A24B] hover:text-[#0F0D0B]"
              >
                Reserve a Table
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
