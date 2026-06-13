import { GlassPanel } from "@/components/ui/glass-panel";
import { cn } from "@/lib/utils";

type SectionCardProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function SectionCard({ title, description, action, children, className }: SectionCardProps) {
  return (
    <GlassPanel className={cn("p-4 sm:p-6", className)}>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-xl font-black text-quest-navy sm:text-2xl">{title}</h2>
          {description ? <p className="mt-2 text-sm leading-6 text-quest-muted">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0 self-start">{action}</div> : null}
      </div>
      {children}
    </GlassPanel>
  );
}
