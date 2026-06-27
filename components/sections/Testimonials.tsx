import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "@/components/motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: "1",
    quote:
      "Bijan manages something rare — it is deeply, authentically Malay without ever feeling self-conscious about it. The Rendang Tok alone is worth the flight to KL.",
    author: "Dining critic, The Edge Malaysia",
  },
  {
    id: "2",
    quote:
      "Twenty years on and every visit feels like the first. The satay peanut sauce is still the benchmark against which I measure all others.",
    author: "Returning guest, Singapore",
  },
  {
    id: "3",
    quote:
      "The colonial setting, the candlelight, the Roti Jala with curry — Bijan understands that great dining is theatre as much as food.",
    author: "Travel writer, Condé Nast Traveller",
  },
];

function StarRow() {
  return (
    <div className="flex gap-1" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-[#C9A24B] text-[#C9A24B]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Rating stat */}
        <FadeInWhenVisible className="mb-14 flex flex-col items-center text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
            Guest Reviews
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold text-[#F2EDE4] lg:text-5xl">
            What Our Guests Say
          </h2>
          <div className="mt-4 h-px w-16 bg-[#C9A24B]" />
          <div className="mt-8 flex items-center gap-4">
            <p className="font-heading text-5xl font-bold text-[#C9A24B]">4.5</p>
            <div>
              <StarRow />
              <p className="mt-1 text-xs text-[#B8B0A2]">3,000+ reviews on Google</p>
            </div>
          </div>
        </FadeInWhenVisible>

        {/* Quotes */}
        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3" staggerDelay={0.15}>
          {testimonials.map(({ id, quote, author }) => (
            <StaggerItem
              key={id}
              className="rounded-sm border border-[#2E2520] bg-[#161210] p-7"
            >
              <StarRow />
              <blockquote className="mt-5">
                <p className="text-sm leading-7 text-[#B8B0A2] italic">"{quote}"</p>
                <footer className="mt-4">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-[#C9A24B]">
                    — {author}
                  </p>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
