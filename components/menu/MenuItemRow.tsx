import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import type { MenuItem, MenuTag } from "@/lib/types";

function tagVariant(tag: MenuTag) {
  if (tag === "Chef's Signature") return "signature";
  if (tag === "Spicy") return "spicy";
  if (tag === "Halal") return "halal";
  return "outline";
}

interface MenuItemRowProps {
  item: MenuItem;
  onAdd?: (item: MenuItem) => void;
  showAdd?: boolean;
}

export default function MenuItemRow({ item, onAdd, showAdd = false }: MenuItemRowProps) {
  return (
    <article className="group flex gap-4 py-5 border-b border-[#2E2520] last:border-0">
      {/* Thumbnail */}
      {item.image && (
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-sm">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Info */}
      <div className="flex flex-1 min-w-0 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="font-heading text-base font-semibold text-[#F2EDE4]">
              {item.name}
            </h3>
            {item.malay && (
              <span className="text-xs italic text-[#B8B0A2]">{item.malay}</span>
            )}
          </div>
          {/* Dotted rule + price */}
          <div className="hidden sm:flex flex-1 items-center gap-1 min-w-8">
            <span className="flex-1 border-b border-dotted border-[#2E2520]" />
          </div>
          <span className="shrink-0 font-heading text-base font-semibold text-[#C9A24B]">
            RM{item.price}
          </span>
        </div>

        <p className="text-[13px] leading-relaxed text-[#B8B0A2] line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center justify-between mt-1 gap-2">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Badge key={tag} variant={tagVariant(tag)}>
                {tag}
              </Badge>
            ))}
          </div>
          {showAdd && onAdd && (
            <button
              onClick={() => onAdd(item)}
              className="shrink-0 h-7 rounded-sm border border-[#C9A24B]/50 px-3 text-[10px] font-medium uppercase tracking-widest text-[#C9A24B] transition-all hover:bg-[#C9A24B] hover:text-[#0F0D0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
