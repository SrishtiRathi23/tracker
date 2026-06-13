import { ArrowRight } from "lucide-react";

import { GlassPanel } from "@/components/ui/glass-panel";

type FeaturePlaceholderProps = {
  title: string;
  description: string;
  bullets: string[];
};

export function FeaturePlaceholder({ title, description, bullets }: FeaturePlaceholderProps) {
  return (
    <GlassPanel className="p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-quest-navy">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-quest-muted">{description}</p>
        </div>
        <div className="hidden rounded-2xl bg-quest-teal/10 p-3 text-quest-teal sm:block">
          <ArrowRight className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {bullets.map((bullet) => (
          <div key={bullet} className="rounded-2xl border border-quest-stroke bg-white/75 px-4 py-4 text-sm font-medium text-quest-navy">
            {bullet}
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
