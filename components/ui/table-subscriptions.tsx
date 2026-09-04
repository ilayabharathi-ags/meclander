import type React from "react";
import { SettingsIcon } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/cnippet-table";

const badgeStyles: Record<string, string> = {
  outline: "text-neutral-950",
  secondary: "border-transparent bg-neutral-100 text-neutral-800",
  default: "border-transparent bg-neutral-950 text-white",
  success: "border-transparent bg-emerald-500/15 text-emerald-700",
  warning: "border-transparent bg-amber-500/15 text-amber-700",
  destructive: "border-transparent bg-red-500/15 text-red-700",
  info: "border-transparent bg-blue-500/15 text-blue-700",
};

function Badge({ variant = "outline", className = "", children }: { variant?: string; className?: string; children?: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${badgeStyles[variant] ?? ""} ${className}`}>
      {children}
    </span>
  );
}

const subscriptions = [
  { billing: "$20/mo", nextBilling: "Mar 1, 2025", plan: "Pro", planVariant: "default", service: "Vercel Pro", status: "Active", statusVariant: "success" },
  { billing: "$21/user/mo", nextBilling: "Mar 15, 2025", plan: "Enterprise", planVariant: "info", service: "GitHub Enterprise", status: "Active", statusVariant: "success" },
  { billing: "$45/editor/mo", nextBilling: "Apr 1, 2025", plan: "Organization", planVariant: "warning", service: "Figma Organization", status: "Active", statusVariant: "success" },
  { billing: "$12.50/user/mo", nextBilling: "—", plan: "Business+", planVariant: "secondary", service: "Slack Business+", status: "Cancelled", statusVariant: "destructive" },
  { billing: "$8/user/mo", nextBilling: "Mar 20, 2025", plan: "Standard", planVariant: "outline", service: "Linear Standard", status: "Trial", statusVariant: "info" },
];

export default function TableSubscriptions() {
  return (
    <div className="flex w-full flex-col">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Service</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Billing</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subscriptions.map((subscription) => (
            <TableRow key={subscription.service}>
              <TableCell>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold">{subscription.service}</span>
                  <span className="text-xs text-neutral-500">Next: {subscription.nextBilling}</span>
                </div>
              </TableCell>
              <TableCell><Badge variant={subscription.planVariant}>{subscription.plan}</Badge></TableCell>
              <TableCell>{subscription.billing}</TableCell>
              <TableCell><Badge variant={subscription.statusVariant}>{subscription.status}</Badge></TableCell>
              <TableCell className="text-right">
                <button className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-semibold transition-colors hover:bg-neutral-100" type="button">
                  <SettingsIcon aria-hidden="true" className="size-3.5" /> Manage
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
