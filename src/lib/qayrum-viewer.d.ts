export const BACKDROP: string;
export function createBottle(
  el: HTMLElement,
  url: string,
  options?: { background?: boolean; onReady?: () => void },
): { dispose(): void };
