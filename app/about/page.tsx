import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Our Story | Bijan Bar & Restaurant",
  description:
    "Learn how Bijan pioneered fine Malay dining in Kuala Lumpur since 2003 — heritage recipes, modern presentation, and an award-winning halal menu.",
};

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Bijan colonial bungalow dining room at night",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=600&q=80",
    alt: "Malay spices and aromatics",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    alt: "Signature dishes plated elegantly",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    alt: "Intimate candlelit table setting",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=600&q=80",
    alt: "Bijan bar — cocktails and wine",
    span: "",
  },
];

const servicePoints = [
  {
    label: "Halal Certified",
    description: "All meats and ingredients are halal. Suitable for all diners.",
  },
  {
    label: "Reservations",
    description:
      "We strongly recommend reservations for dinner, especially on weekends and public holidays.",
  },
  {
    label: "Private Dining",
    description:
      "Our private room seats up to 14 guests — ideal for business dinners and celebrations.",
  },
  {
    label: "Happy Hour",
    description:
      "Selected Malay small plates available from 4:30 PM — 7:00 PM alongside our bar menu.",
  },
  {
    label: "Set Menus",
    description:
      "Corporate and celebration set menus from RM390++ per person. Please enquire in advance.",
  },
  {
    label: "Wine Pairings",
    description:
      "Our curated wine list is selected to complement the bold, spice-forward flavours of Malay cuisine.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page header */}
        <section className="relative pt-32 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
              alt="Bijan restaurant atmosphere"
              fill
              className="object-cover opacity-20"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/60 to-[#0F0D0B]" />
          </div>
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
            <FadeInWhenVisible>
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
                Est. 2003
              </p>
              <h1 className="mt-4 font-heading text-5xl font-bold text-[#F2EDE4] lg:text-6xl">
                Our Story
              </h1>
              <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
              <p className="mt-6 mx-auto max-w-xl text-base leading-7 text-[#B8B0A2]">
                A colonial bungalow, a lifetime of recipes, and the ambition to show the world
                what Malaysian cuisine can be.
              </p>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* History narrative */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Main text */}
            <StaggerContainer className="lg:col-span-7 space-y-6">
              <StaggerItem>
                <h2 className="font-heading text-3xl font-bold text-[#F2EDE4] lg:text-4xl">
                  From Hawker to Heritage
                </h2>
              </StaggerItem>
              <StaggerItem>
                <p className="text-sm leading-8 text-[#B8B0A2]">
                  When Bijan opened its doors in 2003, there was nowhere in Kuala Lumpur quite
                  like it. Malaysian food had long been celebrated at its hawker stalls — plastic
                  stools, zinc rooftops, and flavours that stopped you in your tracks. But no
                  one had asked the question: what if the same food were served in a setting that
                  matched its greatness?
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="text-sm leading-8 text-[#B8B0A2]">
                  The founders of Bijan answered that question inside a lovingly restored 1940s
                  colonial bungalow on Jalan Ceylon, Bukit Ceylon — a heritage neighbourhood in
                  the heart of KL, minutes from KLCC, quietly holding its past against the
                  city's relentless modernisation. The building's high ceilings, timber floors,
                  and verdant garden became the backdrop for a new kind of Malay dining.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="text-sm leading-8 text-[#B8B0A2]">
                  The name <em className="text-[#F2EDE4]">Bijan</em> — Malay for sesame — was
                  chosen for its quiet significance. Sesame, tiny and humble, transforms
                  everything it touches. So too with the kitchen's philosophy: the same
                  generational recipes that have anchored Malay home cooking for centuries,
                  transformed through attention, quality ingredients, and presentation.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="text-sm leading-8 text-[#B8B0A2]">
                  Over two decades, Bijan has earned its reputation not through reinvention but
                  through fidelity — to real Rendang Tok from Perak, cooked for hours until
                  the kerisik darkens and deepens; to Asam Pedas built on a tamarind base that
                  a grandmother from Melaka would recognise; to Roti Jala so delicate they melt
                  on the tongue. Paired with a wine list chosen specifically to complement
                  bold, spice-forward flavours, every meal at Bijan is a celebration of what
                  Malaysian cuisine always deserved to be.
                </p>
              </StaggerItem>
            </StaggerContainer>

            {/* Aside facts */}
            <FadeInWhenVisible
              delay={0.3}
              className="lg:col-span-5 space-y-6"
            >
              <div className="rounded-sm border border-[#2E2520] bg-[#161210] p-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#C9A24B]">
                  At a Glance
                </p>
                <dl className="mt-6 space-y-5">
                  {[
                    { dt: "Opened", dd: "2003" },
                    { dt: "Location", dd: "3 Jalan Ceylon, Bukit Ceylon, KL" },
                    { dt: "Setting", dd: "1940s Colonial Bungalow" },
                    { dt: "Cuisine", dd: "Fine Malay · Halal" },
                    { dt: "Capacity", dd: "80 guests + private room (14)" },
                    { dt: "Google Rating", dd: "4.5 ★ · 3,000+ reviews" },
                  ].map(({ dt, dd }) => (
                    <div key={dt} className="flex justify-between gap-4 border-b border-[#2E2520] pb-4 last:border-0 last:pb-0">
                      <dt className="text-xs uppercase tracking-widest text-[#B8B0A2]">{dt}</dt>
                      <dd className="text-sm text-[#F2EDE4] text-right">{dd}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-sm border border-[#2E2520] bg-[#161210] p-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#C9A24B]">
                  Our Philosophy
                </p>
                <p className="mt-4 text-sm leading-7 text-[#B8B0A2] italic">
                  "Modern in presentation, yet wholesome in flavour. Old and new,
                  held in perfect balance."
                </p>
              </div>
            </FadeInWhenVisible>
          </div>
        </section>

        {/* Gallery */}
        <section className="bg-[#161210] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <FadeInWhenVisible className="mb-12 text-center">
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
                The Space
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold text-[#F2EDE4]">
                Our Ambiance
              </h2>
              <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
              <p className="mt-5 mx-auto max-w-lg text-sm leading-7 text-[#B8B0A2]">
                Intimate yet spacious, the colonial bungalow breathes warmth into every
                corner — teak floors, candlelit tables, and a garden terrace for the senses.
              </p>
            </FadeInWhenVisible>

            <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[480px] lg:h-[560px]">
              {galleryImages.map(({ src, alt, span }, i) => (
                <FadeInWhenVisible
                  key={i}
                  delay={i * 0.08}
                  className={`relative overflow-hidden rounded-sm ${span}`}
                >
                  <Image src={src} alt={alt} fill className="object-cover hover:scale-105 transition-transform duration-700" />
                </FadeInWhenVisible>
              ))}
            </div>
          </div>
        </section>

        {/* Service info */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <FadeInWhenVisible className="mb-12 text-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
              Dining with Us
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-[#F2EDE4]">
              Good to Know
            </h2>
            <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
          </FadeInWhenVisible>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
            {servicePoints.map(({ label, description }) => (
              <StaggerItem
                key={label}
                className="rounded-sm border border-[#2E2520] bg-[#161210] p-6"
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C9A24B]">
                  {label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#B8B0A2]">{description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeInWhenVisible className="mt-12 text-center">
            <Link
              href="/reserve"
              className="inline-flex h-11 items-center rounded-sm bg-[#C9A24B] px-8 text-xs font-semibold uppercase tracking-widest text-[#0F0D0B] transition-all hover:bg-[#A07C2F]"
            >
              Reserve Your Table
            </Link>
          </FadeInWhenVisible>
        </section>
      </main>
      <Footer />
    </>
  );
}
