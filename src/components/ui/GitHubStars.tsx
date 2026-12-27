import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { Star } from 'lucide-react';

interface GitHubStarsProps {
  value: number;
  className?: string;
}

const PARTICLES = [
  { x: -11, y: -13, rotate: -35 },
  { x: 0, y: -17, rotate: 0 },
  { x: 12, y: -12, rotate: 35 },
  { x: -15, y: 0, rotate: -50 },
  { x: 15, y: 1, rotate: 50 },
  { x: -8, y: 12, rotate: -25 },
  { x: 8, y: 13, rotate: 25 },
];

export const GitHubStars: React.FC<GitHubStarsProps> = ({
  value,
  className,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const hasEnteredView = useInView(ref, { once: true, margin: '0px' });
  const prefersReducedMotion = useReducedMotion();
  const count = useMotionValue(0);
  const displayedCount = useTransform(count, (current) =>
    Math.round(current).toLocaleString('id-ID')
  );
  const fillProgress = useTransform(count, (current) =>
    value > 0 ? Math.min((current / value) * 100, 100) : 0
  );
  const fillClipPath = useTransform(
    fillProgress,
    (progress) => `inset(${100 - progress}% 0 0 0)`
  );
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    if (!hasEnteredView) return;

    if (prefersReducedMotion !== false || value <= 0) {
      count.set(value);
      setHasCompleted(true);
      return;
    }

    const animation = animate(count, value, {
      duration: 0.8,
      ease: 'easeOut',
      onComplete: () => setHasCompleted(true),
    });

    return () => animation.stop();
  }, [count, hasEnteredView, prefersReducedMotion, value]);

  return (
    <span
      ref={ref}
      className={`relative inline-flex items-center gap-1 ${className ?? ''}`}
      role="img"
      aria-label={`${value.toLocaleString('id-ID')} stars`}
    >
      <span className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
        <Star className="h-3.5 w-3.5" aria-hidden="true" />
        <motion.span
          className="absolute inset-0 overflow-hidden text-amber-400"
          style={{ clipPath: fillClipPath }}
          aria-hidden="true"
        >
          <Star className="h-3.5 w-3.5 fill-current" />
        </motion.span>
        {prefersReducedMotion === false &&
          hasCompleted &&
          value > 0 &&
          PARTICLES.map((particle, index) => (
            <motion.span
              key={index}
              className="pointer-events-none absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-amber-400"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                x: particle.x,
                y: particle.y,
                rotate: particle.rotate,
                opacity: [0, 1, 0],
                scale: [0.4, 1, 0],
              }}
              transition={{
                duration: 0.45,
                delay: index * 0.025,
                ease: 'easeOut',
              }}
              aria-hidden="true"
            />
          ))}
      </span>
      <motion.span>{displayedCount}</motion.span>
    </span>
  );
};
