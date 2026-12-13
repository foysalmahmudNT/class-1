import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal an element when it scrolls into view.
 */
export function useScrollReveal(
  ref: RefObject<HTMLElement | null>,
  opts: {
    from?: "left" | "right" | "bottom" | "fade";
    duration?: number;
    delay?: number;
    ease?: string;
    once?: boolean;
    [key: string]: any;
  } = {}
) {
  const {
    from = "bottom",
    duration = 0.8,
    delay = 0,
    ease = "power3.out",
    once = true,
    ...rest
  } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fromMap: Record<string, any> = {
      left: { x: -60, opacity: 0 },
      right: { x: 60, opacity: 0 },
      bottom: { y: 50, opacity: 0 },
      fade: { opacity: 0, scale: 0.94 },
    };

    const fromVars = fromMap[from] || fromMap.bottom;

    const anim = gsap.fromTo(
      el,
      { ...fromVars, ...(rest.from || {}) },
      {
        ...(rest.to || {}),
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease,
        scrollTrigger: {
          trigger: el,
          start: once ? "top 82%" : "top 90%",
          end: "bottom 20%",
          toggleActions: once ? "play none none none" : "play none reverse none",
          once,
          ...(rest.scrollTrigger || {}),
        },
      }
    );

    return () => {
      anim.kill();
    };
  }, [ref, from, duration, delay, ease, once, rest]);
}

/**
 * Stagger reveal a list of elements (ref array) on scroll.
 */
export function useStaggerReveal(
  refs: RefObject<HTMLElement | null>[],
  opts: {
    from?: "left" | "right" | "bottom" | "fade";
    duration?: number;
    stagger?: number;
    delay?: number;
    ease?: string;
    once?: boolean;
  } = {}
) {
  const { from = "bottom", duration = 0.6, stagger = 0.15, delay = 0, ease = "power3.out", once = true } = opts;

  useEffect(() => {
    const els = refs.map((r) => r.current).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const fromMap: Record<string, any> = {
      left: { x: -50, opacity: 0 },
      right: { x: 50, opacity: 0 },
      bottom: { y: 45, opacity: 0 },
      fade: { opacity: 0, scale: 0.94 },
    };

    const anim = gsap.fromTo(
      els,
      { ...(fromMap[from] || fromMap.bottom) },
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay,
        stagger,
        ease,
        scrollTrigger: {
          trigger: els[0],
          start: once ? "top 82%" : "top 90%",
          toggleActions: once ? "play none none none" : "play none reverse none",
          once,
        },
      }
    );

    return () => {
      anim.kill();
    };
  }, [refs, from, duration, stagger, delay, ease, once]);
}
