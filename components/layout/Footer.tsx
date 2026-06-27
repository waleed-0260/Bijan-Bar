import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

const hours = [
  { day: "Monday – Friday", time: "4:30 PM – 11:00 PM" },
  { day: "Saturday – Sunday", time: "12:00 PM – 11:00 PM" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#2E2520] bg-[#0F0D0B]">
      {/* Top section */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-heading text-2xl font-bold tracking-[0.14em] text-[#C9A24B] uppercase">
              Bijan
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#B8B0A2]">
              Bar &amp; Restaurant · Est. 2003
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8B0A2]">
              Pioneering refined Malay dining in the heart of Kuala Lumpur.
              Traditional flavours. Modern presentation. Always halal.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#B8B0A2] transition-colors hover:text-[#C9A24B]"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[#B8B0A2] transition-colors hover:text-[#C9A24B]"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A24B]">
              Find Us
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-2.5 text-sm text-[#B8B0A2]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]/60" />
                <span>
                  3 Jalan Ceylon, Bukit Ceylon
                  <br />
                  50200 Kuala Lumpur, Malaysia
                </span>
              </li>
              <li className="flex gap-2.5 text-sm text-[#B8B0A2]">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24B]/60" />
                <a
                  href="tel:+60320317574"
                  className="transition-colors hover:text-[#C9A24B]"
                >
                  +603 2031 7574
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A24B]">
              Opening Hours
            </h3>
            <ul className="mt-4 space-y-2">
              {hours.map(({ day, time }) => (
                <li key={day} className="text-sm text-[#B8B0A2]">
                  <span className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#C9A24B]/60" />
                    {day}
                  </span>
                  <span className="ml-5.5 text-[#F2EDE4]/80">{time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2E2520] px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row">
          <p className="text-[11px] text-[#B8B0A2]/60">
            © {new Date().getFullYear()} Bijan Bar &amp; Restaurant. All rights reserved.
          </p>
          <nav className="flex gap-6">
            {[
              { href: "/menu", label: "Menu" },
              { href: "/reserve", label: "Reservations" },
              { href: "/about", label: "About" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-[11px] text-[#B8B0A2]/60 transition-colors hover:text-[#C9A24B]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
