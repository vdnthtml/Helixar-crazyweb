'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export const ScrollSkew = ({ children }: { children: React.ReactNode }) => {
  const { scrollY } = useScroll();
  const [velocity, setVelocity] = useState(0);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      const now = Date.now();
      const dt = now - lastTime.current;
      if (dt > 0) {
        const dy = latest - lastScrollY.current;
        const v = dy / dt;
        setVelocity(v);
      }
      lastScrollY.current = latest;
      lastTime.current = now;
    });
  }, [scrollY]);

  const springVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const skew = useTransform(springVelocity, [-5, 5], [-2, 2]);

  // Reset velocity after a short delay of no scrolling
  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() - lastTime.current > 100) {
        if (velocity !== 0) setVelocity(0);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [velocity]);

  return (
    <motion.div style={{ skewY: skew, transformOrigin: 'center center' }}>
      {children}
    </motion.div>
  );
};
