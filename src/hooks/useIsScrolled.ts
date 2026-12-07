"use client";

import { useEffect, useState } from "react";

export function useIsScrolled(threshold = 32): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const check = () => {
      const next = window.scrollY > threshold;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [threshold]);

  return isScrolled;
}
