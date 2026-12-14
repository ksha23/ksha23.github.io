import { cn } from "@/lib/utils";
import { blurFadeStyle } from "./blur-fade-style";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  // The element that wraps the text, so the name can be the page's h1.
  as?: "div" | "h1" | "p";
  duration?: number;
  delay?: number;
  yOffset?: number;
}

// Fades a line of text in on page load. See the .blur-fade animation in globals.css.
const BlurFadeText = ({
  text,
  className,
  as: Wrapper = "div",
  duration = 0.4,
  delay = 0,
  yOffset = 8,
}: BlurFadeTextProps) => {
  const style = blurFadeStyle({ duration, delay, yOffset, blur: "8px" });

  return (
    <Wrapper className="flex">
      <span className={cn("blur-fade inline-block", className)} style={style}>
        {text}
      </span>
    </Wrapper>
  );
};

export default BlurFadeText;
