"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type Ref } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Masked, word-by-word scroll reveal. Each word sits in an overflow-hidden
 * sleeve and slides up into view on scroll — the editorial "type rises into
 * frame" effect, built without paid GSAP plugins.
 */
export function RevealText({
  text,
  as: Tag = "div",
  className,
  wordClassName,
  stagger = 0.06,
  delay = 0,
  start = "top 85%",
}: {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  stagger?: number;
  delay?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-word]");

    const ctx = gsap.context(() => {
      gsap.set(words, { yPercent: 120 });
      gsap.to(words, {
        yPercent: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger,
        delay,
        scrollTrigger: { trigger: el, start },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, delay, start]);

  // Cast the polymorphic tag to a concrete component shape so JSX accepts both
  // a forwarded ref and children regardless of which element `as` resolves to.
  const Component = Tag as React.FC<{
    ref?: Ref<HTMLElement>;
    className?: string;
    children?: ReactNode;
  }>;

  return (
    <Component ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span data-word className={`inline-block ${wordClassName ?? ""}`}>
            {word}&nbsp;
          </span>
        </span>
      ))}
    </Component>
  );
}
