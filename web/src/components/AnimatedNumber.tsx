import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

type AnimatedNumberProps = {
  value: number;
  suffix?: string;
  className?: string;
};

export default function AnimatedNumber({ value, suffix = "", className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest).toLocaleString("fr-FR"));
  const isInView = useInView(ref, { once: true, amount: 0.7 });

  useEffect(() => {
    if (!isInView) return undefined;
    const controls = animate(motionValue, value, { duration: 1.4, ease: "easeOut" });
    return controls.stop;
  }, [isInView, motionValue, value]);

  return (
    <span ref={ref} className={className}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
