"use client";

import type * as React from "react";
import { cn } from "@/lib/utils";

export type TableVariant = "default" | "card";

export function Table({ className, variant = "default", ...props }: React.ComponentProps<"table"> & { variant?: TableVariant }) {
  return (
    <div className="relative w-full overflow-x-auto" data-slot="table-container" data-variant={variant}>
      <table className={cn("w-full caption-bottom text-sm", className)} data-slot="table" {...props} />
    </div>
  );
}

export function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead className={cn("[&_tr]:border-b", className)} data-slot="table-header" {...props} />;
}

export function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody className={cn("[&_tr:last-child]:border-0", className)} data-slot="table-body" {...props} />;
}

export function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return <tfoot className={cn("border-t bg-neutral-50 font-medium [&>tr]:last:border-b-0", className)} data-slot="table-footer" {...props} />;
}

export function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return <tr className={cn("border-b transition-colors hover:bg-neutral-50", className)} data-slot="table-row" {...props} />;
}

export function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return <th className={cn("h-12 whitespace-nowrap px-4 text-left align-middle font-semibold text-neutral-500", className)} data-slot="table-head" {...props} />;
}

export function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("whitespace-nowrap p-4 align-middle", className)} data-slot="table-cell" {...props} />;
}

export function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption className={cn("mt-4 text-sm text-neutral-500", className)} data-slot="table-caption" {...props} />;
}

export default Table;
