"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useLiveSiteData } from "@/components/providers/PublicContentProvider";
import { useIsScrolled } from "@/hooks/useIsScrolled";
import { EQ14_EASE } from "@/lib/animations";
import { EQ14Logo } from "../layout/EQ14Logo";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/ui/RichText";
import { stripColorTokens } from "@/lib/richText";

export function Navbar() {
  const { primaryNavigation, ui: uiContent } = useLiveSiteData();
  const pathname = usePathname();
  const isScrolled = useIsScrolled(32);
  const isHome = pathname === "/";
  const isCanvas = pathname.startsWith("/corporate-canvas");
  const isTraining = pathname.startsWith("/corporate-training");

  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const mobileOpen = mobilePath === pathname;
  const setMobileOpen = (open: boolean) => setMobilePath(open ? pathname : null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const useDarkNav = !isScrolled && (isHome || isCanvas);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      const frameId = window.requestAnimationFrame(() => {
        const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        firstFocusable?.focus();
      });

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobilePath(null);
          return;
        }
        if (e.key === "Tab" && drawerRef.current) {
          const drawerFocusables = Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          );
          const focusables = [
            ...(menuButtonRef.current ? [menuButtonRef.current] : []),
            ...drawerFocusables,
          ];
          if (focusables.length === 0) return;

          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement as HTMLElement | null;

          if (e.shiftKey) {
            if (!active || active === first || !focusables.includes(active)) {
              e.preventDefault();
              last.focus();
            }
          } else if (!active || active === last || !focusables.includes(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("keydown", onKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [mobileOpen]);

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          aria-label={stripColorTokens(uiContent.navbar.homeAriaLabel)}
          className="transition-opacity duration-150 hover:opacity-85"
        >
          <EQ14Logo variant={useDarkNav ? "light" : "dark"} />
        </Link>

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
                  "relative inline-flex h-11 items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-colors duration-150",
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
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-[#FFCA20]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Contact Action + 44x44 Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className={cn(
              "eq14-btn-hover hidden h-11 items-center justify-center rounded-lg border border-transparent px-4 text-sm font-medium transition-colors duration-150 hover:border-[#FFCA20] lg:inline-flex",
              isTraining
                ? "bg-[#244F91] text-white hover:bg-[#367DEB]"
                : isCanvas
                  ? "bg-[#087F82] text-white hover:bg-[#06686A]"
                  : useDarkNav
                    ? "bg-[#F4F6F9] text-[#101B33] hover:bg-white"
                    : "bg-[#101B33] text-white hover:bg-[#243B60]"
            )}
          >
            <RichText text={uiContent.navbar.contactLabel} />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={stripColorTokens(mobileOpen ? uiContent.navbar.closeMenuLabel : uiContent.navbar.openMenuLabel)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "eq14-btn-hover inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors hover:border-[#FFCA20] lg:hidden",
              useDarkNav
                ? "border-white/18 text-[#F4F6F9] hover:bg-white/10"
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

      {/* Mobile Drawer with Backdrop & 48px Touch Rows */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#101B33]/45 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              ref={drawerRef}
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EQ14_EASE.executive }}
              className="relative z-50 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#101B33]/10 bg-white shadow-xl lg:hidden"
            >
              <nav
                aria-label="Mobile Navigation"
                className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-8"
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
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-2.5 text-[15px] font-medium transition-colors",
                        isActive
                          ? "border-[#101B33]/15 bg-[#F4F6F9] text-[#101B33]"
                          : "border-transparent text-[#202A39] hover:bg-[#F4F6F9]"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        {item.accentHex ? (
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                            style={{ backgroundColor: item.accentHex }}
                          />
                        ) : (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#66748A]/50" />
                        )}
                        <span>{item.label}</span>
                      </span>
                      {item.divisionTag ? (
                        <span className="text-xs font-normal text-[#66748A]">
                          {item.divisionTag}
                        </span>
                      ) : (
                        <ArrowRight
                          strokeWidth={1.5}
                          className={cn(
                            "h-4 w-4",
                            isActive ? "text-[#FFCA20]" : "text-[#66748A]/60"
                          )}
                        />
                      )}
                    </Link>
                  );
                })}
                <div className="mt-2 border-t border-[#101B33]/10 pt-3">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="eq14-btn-hover flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-transparent bg-[#101B33] text-sm font-medium text-white transition-colors hover:border-[#FFCA20] hover:bg-[#243B60]"
                  >
                    <span><RichText text={uiContent.navbar.contactCta} /></span>
                    <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
