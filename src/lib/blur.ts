import { BLUR } from "./blur.generated";

/**
 * next/image blur-up props for a public image path, if a placeholder exists.
 * Spread onto an <Image>: returns {} when no placeholder is available so it's
 * always safe to use.
 */
export function blurProps(src: string):
  | { placeholder: "blur"; blurDataURL: string }
  | Record<string, never> {
  const blurDataURL = BLUR[src];
  return blurDataURL ? { placeholder: "blur", blurDataURL } : {};
}
