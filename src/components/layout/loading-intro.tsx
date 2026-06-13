"use client";

import { motion } from "framer-motion";
import { BookOpen, Flame, Rocket, ScrollText } from "lucide-react";

import { GlassPanel } from "@/components/ui/glass-panel";
import { Mascot } from "@/components/ui/mascot";

const steps = [
  { label: "Preparing your quest board...", icon: "scrollText" },
  { label: "Loading study missions...", icon: "bookOpen" },
  { label: "Waking up your streak fire...", icon: "flame" }
];

export function LoadingIntro({ animationsEnabled }: { animationsEnabled: boolean }) {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "scrollText":
        return <ScrollText className="h-5 w-5" />;
      case "bookOpen":
        return <BookOpen className="h-5 w-5" />;
      case "flame":
        return <Flame className="h-5 w-5" />;
      default:
        return <ScrollText className="h-5 w-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-quest-sky px-4"
    >
      <div className="absolute inset-0 bg-hero-sky" />
      <motion.div
        animate={animationsEnabled ? { y: [0, -6, 0] } : { y: 0 }}
        transition={animationsEnabled ? { duration: 4.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" } : { duration: 0 }}
        className="absolute left-[8%] top-[18%] rounded-full bg-white/80 p-4 text-quest-yellow shadow-lg"
      >
        <BookOpen className="h-8 w-8" />
      </motion.div>
      <motion.div
        animate={animationsEnabled ? { y: [0, -10, 0], rotate: [0, 4, 0] } : { y: 0, rotate: 0 }}
        transition={animationsEnabled ? { duration: 4.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" } : { duration: 0 }}
        className="absolute right-[9%] top-[18%] rounded-full bg-white/80 p-4 text-quest-coral shadow-lg"
      >
        <Rocket className="h-8 w-8" />
      </motion.div>
      <GlassPanel className="relative z-10 w-full max-w-5xl rounded-[42px] px-8 py-8 sm:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-center gap-4">
              <div className="grid h-20 w-20 place-items-center rounded-[28px] bg-gradient-to-br from-quest-teal to-quest-skyDeep text-3xl font-black shadow-soft">
                Q
              </div>
              <div>
                <h1 className="text-4xl font-black text-quest-navy sm:text-6xl">Questify Tracker</h1>
                <p className="mt-2 text-lg text-quest-muted">Plan quests. Build habits. Become legendary.</p>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {steps.map(({ label, icon }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={animationsEnabled ? { delay: index * 0.15 } : { duration: 0 }}
                  className="flex items-center justify-between rounded-[24px] border border-quest-stroke bg-white/75 px-5 py-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-quest-teal/10 p-3 text-quest-teal">
                      {renderIcon(icon)}
                    </div>
                    <span className="text-lg font-bold text-quest-navy">{label}</span>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-quest-green/15 text-xs font-black text-quest-green">OK</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-5 flex-1 overflow-hidden rounded-full bg-[#F3E7D4]">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "82%" }}
                  transition={animationsEnabled ? { duration: 1.6, ease: "easeOut" } : { duration: 0 }}
                  className="h-full rounded-full bg-gradient-to-r from-quest-teal to-quest-skyDeep"
                />
              </div>
              <span className="text-3xl font-black text-quest-navy">82%</span>
            </div>
          </div>
          <div className="flex justify-center">
            <Mascot size="lg" />
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
