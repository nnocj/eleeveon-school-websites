import Image from "next/image";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Image>, "src"> & { src: string };

// Uses the existing explicit public-theme Tailwind dark variant.
// No page wrapper or layout changes. Original light product assets stay in place.
export default function BrandImage({ src, className = "", ...props }: Props) {
  const light = src === "/branding/eleeveon-parent-logo.png"
    ? "/branding/eleeveon-parent-logo-layers.png" : src;
  const dark = light.replace(/\.png$/, "-dark.png");
  return <>
    <Image {...props} src={light} className={`${className} dark:hidden`} />
    <Image {...props} src={dark} className={`${className} hidden dark:block`} />
  </>;
}
