import { cn } from "@/lib/utils";
import { blurFadeStyle } from "./blur-fade-style";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  blur?: string;
}

// Fades its children in on page load. See the .blur-fade animation in globals.css.
const BlurFade = ({
  children,
  className,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  blur = "6px",
}: BlurFadeProps) => {
  const style = blurFadeStyle({ duration, delay: 0.04 + delay, yOffset, blur });

  return (
    <div className={cn("blur-fade", className)} style={style}>
      {children}
    </div>
  );
};

export default BlurFade;
