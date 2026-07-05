import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = true,
  glow = false,
  glowColor = 'var(--color-primary)',
  delay = 0,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={
        hover
          ? {
              y: -6,
              boxShadow: glow
                ? `0 0 30px ${glowColor}40, 0 0 60px ${glowColor}20, 0 20px 40px rgba(0,0,0,0.3)`
                : '0 20px 40px rgba(0,0,0,0.3)',
            }
          : {}
      }
      className={`glass-card p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
