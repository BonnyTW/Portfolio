import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { personalInfo, aboutStats, aboutTimeline } from '../../data/portfolioData';
import { useInView, useCounter } from '../../hooks/useAnimations';
import { FiMapPin, FiMail, FiCalendar } from 'react-icons/fi';
import profileImg from '../../assets/profile.jpg';

function StatCard({ value, suffix, label, delay }) {
  const [ref, isInView] = useInView({ threshold: 0.3 });
  const count = useCounter(value, 2000, 0, isInView);

  return (
    <GlassCard ref={ref} delay={delay} glow glowColor="var(--color-primary)" className="text-center">
      <p
        className="text-4xl md:text-5xl font-bold mb-1"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        <span className="gradient-text">
          {count}
          {suffix}
        </span>
      </p>
      <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
        {label}
      </p>
    </GlassCard>
  );
}

export default function About() {
  return (
    <section id="about" className="relative" style={{ background: 'var(--color-bg-secondary)' }}>
      {/* Subtle grid bg */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="section-container relative z-10">
        <SectionHeading title="About Me" subtitle="// who am i" />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left: Avatar + Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Avatar container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto lg:mx-0" style={{ marginBottom: '3.5rem' }}>
              {/* Animated border ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, var(--color-primary), var(--color-secondary), var(--color-accent), var(--color-primary))',
                  padding: '3px',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <div
                  className="w-full h-full rounded-full"
                  style={{ background: 'var(--color-bg-secondary)' }}
                />
              </motion.div>

              {/* Avatar Image */}
              <div
                className="absolute inset-3 rounded-full overflow-hidden flex items-center justify-center"
                style={{ background: 'var(--color-bg-tertiary)' }}
              >
                <img
                  src={profileImg}
                  alt={`${personalInfo.firstName} ${personalInfo.lastName}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -right-2 top-6 glass-card px-3 py-1.5 text-xs font-mono"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ color: 'var(--color-secondary)' }}
              >
                ✦ Available for work
              </motion.div>
            </div>

            {/* Description */}
            <div className="space-y-6" style={{ marginTop: '2rem' }}>
              <p
                className="text-lg leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {personalInfo.description}
              </p>

              <div className="flex flex-wrap gap-6 mt-8">
                <div
                  className="flex items-center gap-3 text-sm"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  <FiMapPin className="text-[var(--color-primary)]" />
                  {personalInfo.location}
                </div>
                <div
                  className="flex items-center gap-3 text-sm"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  <FiMail className="text-[var(--color-primary)]" />
                  {personalInfo.email}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3
              className="text-xl font-semibold mb-8 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}
            >
              <FiCalendar className="text-[var(--color-primary)]" />
              My Journey
            </h3>

            <div className="relative pl-8">
              {/* Timeline line */}
              <div
                className="absolute left-0 top-2 bottom-2 w-px"
                style={{
                  background:
                    'linear-gradient(180deg, var(--color-primary), var(--color-secondary), transparent)',
                }}
              />

              {aboutTimeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative mb-10 last:mb-0"
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-8 top-1.5 w-3 h-3 rounded-full border-2"
                    style={{
                      borderColor: 'var(--color-primary)',
                      background: 'var(--color-bg-secondary)',
                      boxShadow: '0 0 10px var(--color-primary)',
                    }}
                  />

                  <GlassCard hover={false} className="!p-6">
                    <p className="text-xs font-mono mb-2" style={{ color: 'var(--color-primary-light)' }}>
                      {item.year}
                    </p>
                    <h4 className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                      {item.title}
                    </h4>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-secondary)' }}>
                      {item.company}
                    </p>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                      {item.description}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6" style={{ marginTop: '7.5rem' }}>
          {aboutStats.map((stat, i) => (
            <StatCard key={i} {...stat} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
