"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Code2,
  Dumbbell,
  FolderKanban,
  GraduationCap,
  Home,
  LayoutGrid,
  LibraryBig,
  Map,
  Menu,
  MessageSquareCode,
  Rocket,
  Settings,
  Sparkles,
  X
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const navScrollTopRef = useRef(0);

  useEffect(() => {
    try {
      const savedScrollTop = window.sessionStorage.getItem("questify-sidebar-scroll");
      if (savedScrollTop) {
        navScrollTopRef.current = Number(savedScrollTop) || 0;
      }
    } catch {
      navScrollTopRef.current = 0;
    }
  }, []);

  useEffect(() => {
    const activeNav = mobileOpen ? mobileNavRef.current : desktopNavRef.current;
    if (!activeNav) {
      return;
    }

    activeNav.scrollTop = navScrollTopRef.current;

    const activeLink = activeNav.querySelector<HTMLElement>('[data-active="true"]');
    if (activeLink) {
      activeLink.scrollIntoView({ block: "nearest", inline: "nearest" });
      rememberNavScroll(activeNav.scrollTop);
    }
  }, [mobileOpen, pathname]);

  const rememberNavScroll = (scrollTop: number) => {
    navScrollTopRef.current = scrollTop;

    try {
      window.sessionStorage.setItem("questify-sidebar-scroll", String(scrollTop));
    } catch {
      // Ignore storage errors and keep the in-memory value.
    }
  };

  const handleNavScroll = (target: HTMLElement) => {
    rememberNavScroll(target.scrollTop);
  };

  const captureCurrentNavScroll = () => {
    const activeNav = mobileOpen ? mobileNavRef.current : desktopNavRef.current;
    if (activeNav) {
      rememberNavScroll(activeNav.scrollTop);
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "home":
        return <Home className="h-5 w-5" />;
      case "layoutGrid":
        return <LayoutGrid className="h-5 w-5" />;
      case "circleHelp":
        return <CircleHelp className="h-5 w-5" />;
      case "map":
        return <Map className="h-5 w-5" />;
      case "rocket":
        return <Rocket className="h-5 w-5" />;
      case "code2":
        return <Code2 className="h-5 w-5" />;
      case "folderKanban":
        return <FolderKanban className="h-5 w-5" />;
      case "briefcaseBusiness":
        return <BriefcaseBusiness className="h-5 w-5" />;
      case "bookOpen":
        return <BookOpen className="h-5 w-5" />;
      case "messageSquareCode":
        return <MessageSquareCode className="h-5 w-5" />;
      case "dumbbell":
        return <Dumbbell className="h-5 w-5" />;
      case "graduationCap":
        return <GraduationCap className="h-5 w-5" />;
      case "libraryBig":
        return <LibraryBig className="h-5 w-5" />;
      case "chartColumn":
        return <ChartColumn className="h-5 w-5" />;
      case "settings":
        return <Settings className="h-5 w-5" />;
      default:
        return <Home className="h-5 w-5" />;
    }
  };

  const renderNav = (ref: RefObject<HTMLElement>) => (
    <nav
      ref={ref}
      className="flex-1 space-y-2 overflow-y-auto px-1"
      onScroll={(event) => handleNavScroll(event.currentTarget)}
    >
      {navItems.map(({ href, label, icon }) => {
        const active = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            data-active={active ? "true" : "false"}
            onClick={() => {
              captureCurrentNavScroll();
              if (mobileOpen) setMobileOpen(false);
            }}
            className={cn(
              "group flex items-center gap-3 rounded-[22px] px-3 py-3 text-sm font-bold transition",
              active ? "bg-gradient-to-r from-quest-teal/20 to-quest-mint/50 text-quest-navy shadow-sm" : "text-quest-muted hover:bg-white hover:text-quest-navy"
            )}
          >
            <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-2xl", active ? "bg-white/90 text-quest-teal" : "bg-slate-50 text-quest-muted group-hover:text-quest-teal")}>
              {renderIcon(icon)}
            </span>
            {!collapsed ? <span className="truncate">{label}</span> : null}
          </Link>
        );
      })}
    </nav>
  );

  const content = (navRef: RefObject<HTMLElement>) => (
    <div className="flex h-full flex-col rounded-[30px] border border-white/70 bg-white/88 p-4 shadow-card backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between gap-3 px-2 pt-1">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[18px] bg-gradient-to-br from-quest-teal to-quest-skyDeep text-2xl font-black text-white shadow-soft">
            Q
          </div>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-2xl font-black tracking-tight text-quest-navy">Questify</p>
              <p className="truncate text-lg font-black text-quest-teal">Tracker</p>
            </div>
          ) : null}
        </Link>
        <button
          type="button"
          className="hidden rounded-2xl border border-quest-stroke p-2 text-quest-muted transition hover:border-quest-teal hover:text-quest-teal lg:inline-flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setCollapsed((value) => !value)}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-2xl border border-quest-stroke p-2 text-quest-muted lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {renderNav(navRef)}

      {!collapsed ? (
        <div className="mt-5 rounded-[26px] bg-gradient-to-br from-quest-teal/18 via-white to-quest-yellow/18 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-black text-quest-navy">
            <Sparkles className="h-4 w-4 text-quest-teal" />
            Questify Status
          </div>
          <p className="text-sm leading-6 text-quest-muted">Routes, local persistence, sound settings, and core tracker coverage are live while the remaining audit gaps are being tightened.</p>
        </div>
      ) : null}
    </div>
  );

  return (
    <>
      <div className="hidden lg:block">
        <div className={cn("transition-all duration-300", collapsed ? "w-[104px]" : "w-[296px]")}>{content(desktopNavRef)}</div>
      </div>

      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          className="fixed left-4 top-4 z-50 inline-flex rounded-2xl border border-white/70 bg-white/90 p-3 text-quest-navy shadow-card backdrop-blur-lg"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <AnimatePresence>
          {mobileOpen ? (
            <>
              <motion.button
                type="button"
                className="fixed inset-0 z-40 bg-[#061840]/18"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-label="Close navigation overlay"
              />
              <motion.div
                initial={{ x: -24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -24, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-y-4 left-4 z-50 w-[calc(100vw-2rem)] max-w-[320px]"
              >
                {content(mobileNavRef)}
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
