"use client";
import { useEffect } from "react";

/** After the first intro, marks <html> so route changes get the paint-roller wipe. */
export function NavFlag() {
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.add("nav-ready"), 1500);
    return () => clearTimeout(t);
  }, []);
  return null;
}
