import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-[100px] w-full rounded-md border border-[#2E2520] bg-[#1E1916] px-3 py-2 text-sm text-[#F2EDE4] placeholder:text-[#B8B0A2]/60 transition-colors resize-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0F0D0B]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
