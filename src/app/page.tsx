import { HeroBanner } from "@/components/dashboard/hero-banner";
import { HomeDashboard } from "@/components/dashboard/home-dashboard";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <HeroBanner />
      <HomeDashboard />
    </div>
  );
}
