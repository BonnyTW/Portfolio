import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary), var(--color-accent))',
        boxShadow: '0 0 10px var(--color-primary), 0 0 20px rgba(99, 102, 241, 0.3)',
      }}
    />
  );
}
