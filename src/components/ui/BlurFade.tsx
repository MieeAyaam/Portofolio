import React, { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type MotionProps,
  type UseInViewOptions,
} from 'motion/react';

type Direction = 'up' | 'down' | 'left' | 'right';

interface BlurFadeProps extends Omit<MotionProps, 'animate' | 'initial' | 'transition' | 'variants'> {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: Direction;
  inView?: boolean;
  inViewMargin?: UseInViewOptions['margin'];
  blur?: string;
}

export const BlurFade: React.FC<BlurFadeProps> = ({
  children,
  className,
  duration = 0.4,
  delay = 0,
  offset = 6,
  direction = 'down',
  inView = true,
  inViewMargin = '-50px',
  blur = '6px',
  ...props
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const hasEnteredView = useInView(ref, { once: true, margin: inViewMargin });
  const prefersReducedMotion = useReducedMotion();
  const horizontal = direction === 'left' || direction === 'right';
  const initialOffset =
    direction === 'right' || direction === 'down' ? -offset : offset;

  return (
    <motion.div
      {...props}
      ref={ref}
      initial={prefersReducedMotion !== false ? false : 'hidden'}
      animate={
        prefersReducedMotion !== false || !inView || hasEnteredView
          ? 'visible'
          : 'hidden'
      }
      variants={{
        hidden: {
          [horizontal ? 'x' : 'y']: initialOffset,
          opacity: 0,
          filter: `blur(${blur})`,
        },
        visible: {
          [horizontal ? 'x' : 'y']: 0,
          opacity: 1,
          filter: 'blur(0px)',
        },
      }}
      transition={{
        delay: 0.04 + delay,
        duration: prefersReducedMotion === false ? duration : 0,
        ease: 'easeOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
