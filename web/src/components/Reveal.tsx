import { motion, type HTMLMotionProps } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article";
} & Pick<HTMLMotionProps<"div">, "id">;

export default function Reveal({ children, delay = 0, className, as = "div", id }: RevealProps) {
  const [mounted, setMounted] = useState(false);
  const Component = motion[as];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Component
      id={id}
      className={className}
      initial={mounted ? { opacity: 0, y: 28 } : false}
      whileInView={mounted ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
}
