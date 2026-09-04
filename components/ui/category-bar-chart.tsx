"use client";

import * as React from "react";
import { addDays, addMonths, format, startOfToday } from "date-fns";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type DateRange = { from: Date; to: Date };

const weeklyData = [
  { width: 29.41, color: "bg-blue-500", label: "Website" },
  { width: 19.61, color: "bg-cyan-500", label: "Campus Events" },
  { width: 16.34, color: "bg-indigo-500", label: "Student Referrals" },
  { width: 13.07, color: "bg-orange-500", label: "Social Media" },
  { width: 9.8, color: "bg-amber-500", label: "Schools" },
  { width: 6.53, color: "bg-emerald-500", label: "Partners" },
  { width: 5.23, color: "bg-emerald-300", label: "Other" },
];

const monthlyData = [
  { width: 34.5, color: "bg-blue-500", label: "Website" },
  { width: 22.1, color: "bg-cyan-500", label: "Campus Events" },
  { width: 15.4, color: "bg-indigo-500", label: "Student Referrals" },
  { width: 10.8, color: "bg-orange-500", label: "Social Media" },
  { width: 9.2, color: "bg-amber-500", label: "Schools" },
  { width: 4, color: "bg-emerald-500", label: "Partners" },
  { width: 4, color: "bg-emerald-300", label: "Other" },
];

export const CategoryBarChart = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  const [selectedPeriod, setSelectedPeriod] = React.useState("weekly");
  const today = startOfToday();
  const weeklyRange: DateRange = { from: today, to: addDays(today, 7) };
  const monthlyRange: DateRange = { from: today, to: addMonths(today, 1) };
  const period = selectedPeriod === "weekly" ? weeklyRange : monthlyRange;
  const channelData = selectedPeriod === "weekly" ? weeklyData : monthlyData;
  const totalLeads = selectedPeriod === "weekly" ? 246 : 1024;

  return (
    <Card className={cn("flex h-full w-full flex-col gap-0 rounded-3xl p-6 shadow-none", className)} {...props}>
      <CardHeader className="flex flex-row items-center justify-between p-0">
        <div className="flex items-center gap-1">
          <CardTitle className="text-base font-medium text-muted-foreground">
            Admissions Channels
          </CardTitle>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger aria-label="About admissions channels">
                <svg width={20} height={20} viewBox="0 0 20 20" fill="none" className="size-5 text-muted-foreground/50" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M10 16.25a6.25 6.25 0 100-12.5 6.25 6.25 0 000 12.5zm1.116-3.041l.1-.408a1.709 1.709 0 01-.25.083 1.176 1.176 0 01-.308.048c-.193 0-.329-.032-.407-.095-.079-.064-.118-.184-.118-.359a3.514 3.514 0 01.118-.672l.373-1.318c.037-.121.062-.255.075-.4a3.73 3.73 0 00.02-.304.866.866 0 00-.292-.678c-.195-.174-.473-.26-.833-.26-.2 0-.412.035-.636.106-.224.07-.459.156-.704.256l-.1.409c.073-.028.16-.057.262-.087.101-.03.2-.045.297-.045.198 0 .331.034.4.1.07.066.105.185.105.354 0 .093-.01.197-.034.31a6.216 6.216 0 01-.084.36l-.374 1.325c-.033.14-.058.264-.073.374-.015.11-.022.22-.022.325 0 .272.1.496.301.673.201.177.483.265.846.265.236 0 .443-.03.621-.092s.417-.152.717-.27zM11.05 7.85a.772.772 0 00.26-.587.78.78 0 00-.26-.59.885.885 0 00-.628-.244.893.893 0 00-.63.244.778.778 0 00-.264.59c0 .23.088.426.263.587a.897.897 0 00.63.243.888.888 0 00.629-.243z" fill="currentColor" />
                </svg>
              </TooltipTrigger>
              <TooltipContent className="max-w-70">
                <p className="text-xs">Compare weekly and monthly enquiries across MEC admissions channels.</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="h-8 w-auto gap-2">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 p-0 pt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl font-medium leading-none tracking-tight tabular-nums">{totalLeads}</span>
          <p className="text-sm text-green-600">
            {selectedPeriod === "weekly" ? "+2.1%" : "+5.4%"}{" "}
            <span className="text-muted-foreground">from last {selectedPeriod === "weekly" ? "week" : "month"}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <p className="text-sm text-muted-foreground">{format(period.from, "MMM dd, yyyy")}</p>
            <p className="text-sm text-muted-foreground">{format(period.to, "MMM dd, yyyy")}</p>
          </div>

          <TooltipProvider>
            <div className="flex gap-1">
              {channelData.map((item) => (
                <Tooltip key={item.label} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <div className="h-[42px] rounded-sm transition-all" style={{ width: `${item.width}%` }}>
                      <div className={cn("h-full rounded-sm", item.color)} />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent sideOffset={1}>
                    <p className="text-xs text-muted-foreground">{item.label} — <span className="font-medium text-foreground">{item.width}%</span></p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </div>

        <Separator />
        <p className="text-xs leading-5 text-muted-foreground">
          This chart shows where prospective students discover MEC, helping the admissions team understand which channels create the strongest engagement.
        </p>
      </CardContent>
    </Card>
  );
};

export default CategoryBarChart;
