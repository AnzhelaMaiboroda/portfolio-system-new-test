// Єдина точка входу для GSAP: плагіни реєструються тут один раз.
// Імпортувати лише з клієнтських компонентів ("use client"):
// import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
