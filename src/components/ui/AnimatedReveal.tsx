import React from 'react';
import { useIntersection } from '../../hooks/useIntersection';
import { cn } from '../../utils/cn';

interface AnimatedRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  direction?: 'up' | 'fade';
  threshold?: number;
}

/**
 * Wraps children in a scroll-triggered reveal animation.
 * Respects prefers-reduced-motion via CSS.
 */
export const AnimatedReveal: React.FC<AnimatedRevealProps> = ({
  children,
  className,
  delay = 0,
  direction = 'up',
  threshold = 0.12,
}) => {
  const [ref, isVisible] = useIntersection<HTMLDivElement>({ threshold });

  const baseStyle: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible
      ? 'none'
      : direction === 'up'
        ? 'translateY(24px)'
        : 'none',
    transition: `opacity 0.65s ease ${delay}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
  };

  return (
    <div ref={ref} style={baseStyle} className={cn(className)}>
      {children}
    </div>
  );
};
