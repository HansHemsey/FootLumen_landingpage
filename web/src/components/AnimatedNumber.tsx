import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type AnimatedNumberProps = {
  value: number;
  suffix?: string;
  className?: string;
};

export default function AnimatedNumber({ value, suffix = "", className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const motionValue = useMotionValue(value);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest).toLocaleString("fr-FR"));
  const isInView = useInView(ref, { once: true, amount: 0.7 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;
    if (!isInView) return undefined;
    motionValue.set(0);
    const controls = animate(motionValue, value, { duration: 1.4, ease: "easeOut" });
    return controls.stop;
  }, [isInView, motionValue, mounted, value]);

  return (
    <span ref={ref} className={className}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
