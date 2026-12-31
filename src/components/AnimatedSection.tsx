"use client";

import { useRef, useEffect, type ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "slide-up" | "slide-left" | "slide-right" | "scale-in";
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  variant = "slide-up",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const reveal = () => {
      if (delay > 0) {
        timer = setTimeout(() => el.classList.add("is-visible"), delay * 1000);
      } else {
        el.classList.add("is-visible");
      }
    };

    // Reveal immediately if already in or scrolled past the viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      reveal();
      return () => {
        if (timer) clearTimeout(timer);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          reveal();
          observer.unobserve(el);
        }
      },
      { threshold: 0, rootMargin: "0px 0px 40px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [delay]);

  const variantClass = variant !== "slide-up" ? variant : "";

  return (
    <div
      ref={ref}
      className={`animated-section ${variantClass} ${className}`}
    >
      {children}
    </div>
  );
}
