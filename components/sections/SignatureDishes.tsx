import Image from "next/image";
import Link from "next/link";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { signatureDishes } from "@/lib/data/menu";

export default function SignatureDishes() {
  const dishes = signatureDishes.slice(0, 6);

  return (
    <section className="bg-[#161210] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <StaggerContainer className="mb-14 text-center">
          <StaggerItem>
            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
              From Our Kitchen
            </p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="mt-4 font-heading text-4xl font-bold text-[#F2EDE4] lg:text-5xl">
              Signature Dishes
            </h2>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-4 mx-auto h-px w-16 bg-[#C9A24B]" />
          </StaggerItem>
          <StaggerItem>
            <p className="mt-5 mx-auto max-w-md text-sm leading-7 text-[#B8B0A2]">
              Each dish is a journey through Malaysia's culinary regions — slow-cooked,
              spice-deep, and built on recipes handed down over generations.
            </p>
          </StaggerItem>
        </StaggerContainer>

        <StaggerContainer
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.1}
        >
          {dishes.map((dish) => (
            <StaggerItem key={dish.id}>
              <Link
                href="/menu"
                className="group block overflow-hidden rounded-sm bg-[#1E1916] border border-[#2E2520] transition-all hover:border-[#C9A24B]/40"
              >
                {dish.image && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E1916] via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-lg font-semibold text-[#F2EDE4] leading-snug">
                      {dish.name}
                    </h3>
                    <span className="shrink-0 font-heading text-base font-semibold text-[#C9A24B]">
                      RM{dish.price}
                    </span>
                  </div>
                  {dish.malay && (
                    <p className="mt-0.5 text-xs italic text-[#B8B0A2]">{dish.malay}</p>
                  )}
                  <p className="mt-2 text-[13px] leading-relaxed text-[#B8B0A2] line-clamp-2">
                    {dish.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {dish.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={
                          tag === "Chef's Signature"
                            ? "signature"
                            : tag === "Spicy"
                            ? "spicy"
                            : tag === "Halal"
                            ? "halal"
                            : "outline"
                        }
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-flex h-11 items-center rounded-sm border border-[#C9A24B] px-7 text-xs font-medium uppercase tracking-widest text-[#C9A24B] transition-all hover:bg-[#C9A24B] hover:text-[#0F0D0B]"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
