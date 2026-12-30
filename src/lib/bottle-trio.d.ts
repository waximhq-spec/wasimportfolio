export const BACKDROP: string;
export function createTrio(
  el: HTMLElement,
  url: string,
  options?: { labels?: boolean; background?: boolean; onReady?: () => void },
): { dispose(): void };
