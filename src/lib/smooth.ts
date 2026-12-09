import type Lenis from "lenis";

/** The page's smooth-scroll instance, or null when it is off (reduced motion) or not started yet. */
let instance: Lenis | null = null;
export const getLenis = () => instance;
export const setLenis = (l: Lenis | null) => {
  instance = l;
};
