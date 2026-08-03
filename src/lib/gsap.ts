import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

export let smoother: ScrollSmoother | null = null;

export const setSmoother = (instance: ScrollSmoother) => {
    smoother = instance;
};

export { gsap, ScrollTrigger, ScrollSmoother, useGSAP };