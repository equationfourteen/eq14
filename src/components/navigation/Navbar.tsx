"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { useIsScrolled } from "@/hooks/useIsScrolled";
import { EQ14_EASE } from "@/lib/animations";
import { EQ14Logo } from "../layout/EQ14Logo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isScrolled = useIsScrolled(32);
  const isHome = pathname === "/";
  const isCanvas = pathname.startsWith("/corporate-canvas");
  const isTraining = pathname.startsWith("/corporate-training");

  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const mobileOpen = mobilePath === pathname;
  const setMobileOpen = (open: boolean) => setMobilePath(open ? pathname : null);

  const useDarkNav = !isScrolled && (isHome || isCanvas);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        useDarkNav
          ? isCanvas
            ? "border-white/10 bg-[#142D3D]/85 backdrop-blur-md"
            : "border-white/10 bg-[#101B33]/85 backdrop-blur-md"
          : "border-[#101B33]/10 bg-white/95 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="EQ14 Home"
            className="transition-opacity duration-150 hover:opacity-85"
          >
            <EQ14Logo variant={useDarkNav ? "light" : "dark"} />
          </Link>

          {isTraining && (
            <span className="hidden rounded-md border border-[#244F91]/25 bg-[#244F91]/8 px-2.5 py-0.5 text-xs font-medium text-[#244F91] sm:inline-block">
              Corporate Training
            </span>
          )}
          {isCanvas && (
            <span
              className={cn(
                "hidden rounded-md px-2.5 py-0.5 text-xs font-medium sm:inline-block",
                useDarkNav
                  ? "border border-[#A7E4D1]/30 bg-[#087F82]/30 text-[#A7E4D1]"
                  : "border border-[#087F82]/25 bg-[#087F82]/10 text-[#087F82]"
              )}
            >
              Corporate Canvas
            </span>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {primaryNavigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-colors duration-150",
                  useDarkNav
                    ? "text-[#B4C0D3] hover:bg-white/8 hover:text-white"
                    : "text-[#435066] hover:bg-[#101B33]/5 hover:text-[#101B33]",
                  isActive &&
                    (useDarkNav
                      ? "bg-white/10 text-white"
                      : "bg-[#101B33]/6 text-[#101B33]")
                )}
              >
                {item.accentHex && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-[2px]"
                    style={{ backgroundColor: item.accentHex }}
                  />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Contact Action + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={cn(
              "hidden h-9 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors duration-150 lg:inline-flex",
              isTraining
                ? "bg-[#244F91] text-white hover:bg-[#367DEB]"
                : isCanvas
                  ? "bg-[#087F82] text-white hover:bg-[#12A88A]"
                  : useDarkNav
                    ? "bg-[#F4F6F9] text-[#101B33] hover:bg-white"
                    : "bg-[#101B33] text-white hover:bg-[#243B60]"
            )}
          >
            Contact
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden",
              useDarkNav
                ? "border-white/15 text-[#F4F6F9] hover:bg-white/10"
                : "border-[#101B33]/15 text-[#101B33] hover:bg-[#F4F6F9]"
            )}
          >
            {mobileOpen ? (
              <X strokeWidth={1.5} className="h-5 w-5" />
            ) : (
              <Menu strokeWidth={1.5} className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EQ14_EASE.executive }}
            className="overflow-hidden border-t border-[#101B33]/10 bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4"
            >
              {primaryNavigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#101B33] hover:bg-[#F4F6F9]",
                      isActive && "bg-[#F4F6F9]"
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.accentHex && (
                        <span
                          className="h-2 w-2 rounded-[2px]"
                          style={{ backgroundColor: item.accentHex }}
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                    {item.divisionTag && (
                      <span className="text-xs text-[#66748A]">
                        {item.divisionTag}
                      </span>
                    )}
                  </Link>
                );
              })}
              <div className="mt-2 border-t border-[#101B33]/10 pt-3">
                <Link
                  href="/contact"
                  className="flex h-10 w-full items-center justify-center rounded-lg bg-[#101B33] text-sm font-medium text-white"
                >
                  Contact
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
