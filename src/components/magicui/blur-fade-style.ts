import type { CSSProperties } from "react";

// Inline variables read by the .blur-fade animation in globals.css.
export function blurFadeStyle(options: {
  duration: number;
  delay: number;
  yOffset: number;
  blur: string;
}): CSSProperties {
  return {
    "--blur-fade-duration": `${options.duration}s`,
    "--blur-fade-delay": `${options.delay}s`,
    "--blur-fade-y": `${-options.yOffset}px`,
    "--blur-fade-blur": options.blur,
  } as CSSProperties;
}
