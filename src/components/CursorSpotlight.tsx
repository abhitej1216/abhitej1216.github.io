import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export function CursorSpotlight() {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(560px circle at ${springX}px ${springY}px, rgba(56, 189, 248, 0.085), rgba(167, 139, 250, 0.03) 38%, transparent 72%)`;

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleLeave = () => {
      mouseX.set(-500);
      mouseY.set(-500);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500 hidden md:block"
      style={{ background }}
    />
  );
}
