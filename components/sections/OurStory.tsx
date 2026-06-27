import Image from "next/image";
import Link from "next/link";
import { FadeInWhenVisible, StaggerContainer, StaggerItem } from "@/components/motion";

export default function OurStory() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
        {/* Text */}
        <StaggerContainer>
          <StaggerItem>
            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A24B]">
              Our Story
            </p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="mt-4 font-heading text-4xl font-bold leading-tight text-[#F2EDE4] lg:text-5xl">
              Where Heritage
              <br />
              <span className="italic font-light">Meets the Modern Table</span>
            </h2>
          </StaggerItem>
          <StaggerItem>
            <div className="mt-2 h-px w-16 bg-[#C9A24B]" />
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 text-sm leading-7 text-[#B8B0A2]">
              Bijan — Malay for <em className="text-[#F2EDE4]">sesame</em> — opened in 2003 with a singular
              ambition: to elevate the flavours of Malaysia's hawker culture into an experience
              worthy of its culinary heritage. Set in a lovingly restored colonial bungalow on
              Jalan Ceylon, Bukit Ceylon, Bijan was among the very first restaurants to bring
              fine Malay dining to Kuala Lumpur's international dining scene.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 text-sm leading-7 text-[#B8B0A2]">
              Our kitchen honours generations-old recipes — Rendang Tok from Perak, Asam Pedas
              from Melaka, Masak Lemak from Negeri Sembilan — cooked with the same patience and
              care as always, but presented with an elegance that surprises and delights. Paired
              with a curated wine list and cocktails that echo local botanicals, every visit is
              a celebration of Malaysia's extraordinary table.
            </p>
          </StaggerItem>
          <StaggerItem>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#C9A24B] transition-opacity hover:opacity-70"
            >
              Read our full story
              <span className="h-px w-8 bg-[#C9A24B] transition-all group-hover:w-12" />
            </Link>
          </StaggerItem>
        </StaggerContainer>

        {/* Images */}
        <FadeInWhenVisible className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80"
              alt="Bijan restaurant interior — candlelit dining room"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 pt-8">
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=80"
                alt="Traditional Malay spices and ingredients"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=600&q=80"
                alt="Bijan signature satay"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}
