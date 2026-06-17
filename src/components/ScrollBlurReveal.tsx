import React from 'react';
import { motion } from 'motion/react';

interface ScrollBlurRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export default function ScrollBlurReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  yOffset = 15,
}: ScrollBlurRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)', y: yOffset }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.16, 1, 0.3, 1], // fluid organic easeOutExpo curve
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
