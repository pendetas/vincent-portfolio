import { useEffect, useState } from "react";
import NumberFlow, { usePrefersReducedMotion } from "@number-flow/react";
import { motion } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (prefersReducedMotion) {
      setProgress(100);
      const completeTimer = window.setTimeout(onComplete, 150);

      return () => {
        window.clearTimeout(completeTimer);
        document.body.style.overflow = previousOverflow;
      };
    }

    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          window.clearInterval(interval);
          return 100;
        }

        const increment = current < 70 ? 3 : current < 92 ? 2 : 1;
        return Math.min(current + increment, 100);
      });
    }, 45);

    const completeTimer = window.setTimeout(onComplete, 2200);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(completeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: prefersReducedMotion ? 0.1 : 0.75, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#050505] px-6 py-8 text-white md:px-12 md:py-10"
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        <span>Vincent Alvaro</span>
        <span>Interior Design Portfolio</span>
      </div>

      <div className="relative flex items-end justify-between border-b border-neutral-800 pb-6">
        <p className="max-w-xs font-serif text-sm italic text-neutral-500 md:text-base">
          Preparing spatial experiences
        </p>

        <div className="flex items-start font-mono text-[clamp(4rem,16vw,13rem)] font-light leading-[0.75] tracking-[-0.08em] text-[#eeeeee]">
          <NumberFlow value={progress} suffix="%" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-neutral-900">
        <motion.div
          className="h-full origin-left bg-accent"
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.12, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
