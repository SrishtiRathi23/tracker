import { Sparkles } from "lucide-react";

import { GlassPanel } from "@/components/ui/glass-panel";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  rightSlot?: React.ReactNode;
};

export function PageHeader({ eyebrow, title, description, rightSlot }: PageHeaderProps) {
  return (
    <GlassPanel className="relative overflow-hidden px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
      <div className="cloud-strip absolute inset-0 opacity-60" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-quest-teal sm:text-sm">
            <Sparkles className="h-4 w-4" />
            <span className="truncate">{eyebrow}</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-quest-navy sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-quest-muted sm:text-base">{description}</p>
        </div>
        {rightSlot}
      </div>
    </GlassPanel>
  );
}
