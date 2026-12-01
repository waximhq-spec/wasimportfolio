import Image from "next/image";

/**
 * Official ELYNT Technologies horizontal logo (v1.2, Dark-FullColour-OnObsidian).
 * The SVG in /public/brand is the approved file, unchanged. Do not redraw or edit it.
 */
export function ElyntLogo({ decorative = false, className }: { decorative?: boolean; className?: string }) {
  return (
    <Image
      src="/brand/elynt-horizontal.svg"
      width={549}
      height={182}
      alt={decorative ? "" : "ELYNT Technologies"}
      className={`block h-auto w-full ${className ?? ""}`}
    />
  );
}
