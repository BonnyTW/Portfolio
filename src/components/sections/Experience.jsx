import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { experiences } from '../../data/portfolioData';
import { FiBriefcase, FiBookOpen, FiMapPin, FiCalendar } from 'react-icons/fi';

const typeConfig = {
  work: {
    icon: FiBriefcase,
    color: 'var(--color-primary)',
    light: 'var(--color-primary-light)',
    label: 'Work',
    gradient: 'linear-gradient(135deg, var(--color-primary)20, var(--color-primary)05)',
  },
  education: {
    icon: FiBookOpen,
    color: 'var(--color-secondary)',
    light: 'var(--color-secondary-light)',
    label: 'Education',
    gradient: 'linear-gradient(135deg, var(--color-secondary)20, var(--color-secondary)05)',
  },
};

function ExperienceCard({ exp, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const cfg = typeConfig[exp.type];
  const Icon = cfg.icon;
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`exp-row ${isLeft ? 'exp-row-left' : 'exp-row-right'}`}>
      {/* Timeline node */}
      <div className="exp-node-col">
        <motion.div
          className="exp-node"
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: index * 0.15 }}
          style={{
            background: 'var(--color-bg-primary)',
            borderColor: cfg.color,
            boxShadow: `0 0 0 4px var(--color-bg-primary), 0 0 20px color-mix(in srgb, ${cfg.color} 30%, transparent)`,
          }}
        >
          <Icon size={15} style={{ color: cfg.color }} />
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        className={`exp-card-col ${isLeft ? 'exp-card-left' : 'exp-card-right'}`}
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.div
          className="exp-card"
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          style={{ '--exp-color': cfg.color }}
        >
          {/* Accent top line */}
          <div
            className="exp-card-line"
            style={{ background: `linear-gradient(90deg, ${cfg.color}, transparent)` }}
          />

          {/* Type badge */}
          <div
            className="exp-type-badge"
            style={{
              background: `color-mix(in srgb, ${cfg.color} 8%, transparent)`,
              color: cfg.color,
              borderColor: `color-mix(in srgb, ${cfg.color} 20%, transparent)`,
            }}
          >
            <Icon size={11} />
            {cfg.label}
          </div>

          {/* Date */}
          <div className="exp-date">
            <FiCalendar size={11} />
            {exp.date}
          </div>

          {/* Title */}
          <h3 className="exp-title">{exp.title}</h3>

          {/* Company + Location */}
          <div className="exp-company-row">
            <span style={{ color: cfg.color }}>{exp.company}</span>
            <span className="exp-location">
              <FiMapPin size={11} />
              {exp.location}
            </span>
          </div>

          {/* Description */}
          <p className="exp-description">{exp.description}</p>

          {/* Skills */}
          <div className="exp-skills">
            {exp.skills.map((s) => (
              <span
                key={s}
                className="exp-skill-tag"
                style={{
                  background: `color-mix(in srgb, ${cfg.color} 6%, transparent)`,
                  color: cfg.light,
                  borderColor: `color-mix(in srgb, ${cfg.color} 15%, transparent)`,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden"
      style={{ background: 'var(--color-bg-primary)' }}
    >
      {/* Subtle glow decorations */}
      <div
        className="absolute top-1/3 left-0 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-primary)/0.04, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/3 right-0 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-secondary)/0.04, transparent 70%)' }}
      />

      <div className="section-container relative z-10">
        <SectionHeading title="Experience" subtitle="// my journey" />

        <div style={{ height: 'clamp(2rem, 4vw, 4rem)' }} />

        {/* Timeline wrapper */}
        <div className="exp-timeline">
          {/* Center vertical line */}
          <div className="exp-timeline-line" />

          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
