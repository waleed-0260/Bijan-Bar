import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-widest transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#C9A24B]/40 bg-[#C9A24B]/10 text-[#C9A24B]",
        spicy: "border-red-800/40 bg-red-900/20 text-red-400",
        halal: "border-emerald-800/40 bg-emerald-900/20 text-emerald-400",
        signature: "border-[#C9A24B] bg-[#C9A24B]/20 text-[#C9A24B]",
        outline: "border-[#2E2520] text-[#B8B0A2]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
