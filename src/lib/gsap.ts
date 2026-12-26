import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

export let smoother: ScrollSmoother | null = null;

export const setSmoother = (instance: ScrollSmoother) => {
    smoother = instance;
};

export const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const scrollToSection = (id: string, position?: string) => {
    const section = document.getElementById(id);

    if (!section) return;

    ScrollSmoother.get()?.scrollTo(section, !prefersReducedMotion(), position);
};

export { gsap, ScrollTrigger, ScrollSmoother, useGSAP };