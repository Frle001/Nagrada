import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-[12px] border border-border bg-input-background px-4 py-2.5 text-[15px] transition-all outline-none",
        "placeholder:text-[#9CA3AF]",
        "focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary-soft",
        "disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF]",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
