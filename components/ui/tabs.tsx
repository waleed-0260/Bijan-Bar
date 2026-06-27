"use client";

import * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        "inline-flex items-center gap-1 rounded-none border-b border-[#2E2520] bg-transparent p-0",
        className
      )}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "relative inline-flex items-center justify-center whitespace-nowrap px-4 py-3 text-xs font-medium uppercase tracking-widest text-[#B8B0A2] transition-colors",
        "hover:text-[#F2EDE4]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:text-[#C9A24B] data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-px data-[state=active]:after:bg-[#C9A24B] data-[state=active]:after:content-['']",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn(
        "mt-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]",
        className
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
