import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import type { PageContext } from "@/lib/salesAgentTypes";

const OBSERVED_SECTION_IDS = ["hero", "capabilities", "lab-systems", "principles", "faq"];

export function usePageAwareness(): PageContext {
  const { pathname } = useLocation();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrollDepth, setScrollDepth] = useState<number>(0);
  const [timeOnPageSec, setTimeOnPageSec] = useState<number>(0);
  const [viewedSections, setViewedSections] = useState<string[]>(["hero"]);
  const startedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    startedAtRef.current = Date.now();
    setTimeOnPageSec(0);
    setScrollDepth(0);
    setActiveSection(pathname === "/" ? "hero" : pathname.replace(/^\//, "") || "page");

    const interval = window.setInterval(() => {
      setTimeOnPageSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 2000);

    return () => window.clearInterval(interval);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollDepth(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setScrollDepth(pct);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") return;

    const elements = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top?.target?.id) {
          const id = top.target.id;
          setActiveSection(id);
          setViewedSections((prev) => (prev.includes(id) ? prev : [...prev, id]));
        }
      },
      { threshold: [0.2, 0.45, 0.7] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return {
    pathname,
    activeSection,
    scrollDepth,
    timeOnPageSec,
    viewedSections,
  };
}
