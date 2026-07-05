import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { skillCategories } from '../../data/portfolioData';
import {
  SiReact,
  SiJavascript,
  SiThreedotjs,
  SiHtml5,
  SiSpringboot,
  SiFastapi,
  SiGo,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiLinux,
  SiArduino,
  SiCplusplus,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';

/* ── Icon mapping from data keys to react-icons components ── */
const skillIconMap = {
  react: SiReact,
  javascript: SiJavascript,
  css: FaCss3Alt,
  threejs: SiThreedotjs,
  html: SiHtml5,
  springboot: SiSpringboot,
  fastapi: SiFastapi,
  go: SiGo,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  git: SiGit,
  docker: SiDocker,
  linux: SiLinux,
  iot: SiArduino,
  cpp: SiCplusplus,
};

/* ── Animated circular progress ring ── */
function CircularProgress({ level, color, size = 56, strokeWidth = 3.5 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg width={size} height={size} className="circular-progress">
      {/* Track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--color-bg-tertiary)"
        strokeWidth={strokeWidth}
      />
      {/* Progress arc */}
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: circumference - (level / 100) * circumference }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        style={{
          transformOrigin: 'center',
          transform: 'rotate(-90deg)',
          filter: `drop-shadow(0 0 6px color-mix(in srgb, ${color} 50%, transparent))`,
        }}
      />
    </svg>
  );
}

/* ── Skill icon component using real SVG icons ── */
function SkillIcon({ iconKey, color, size = 28 }) {
  const IconComponent = skillIconMap[iconKey];

  return (
    <div
      className="skill-icon-badge"
      style={{
        background: `linear-gradient(135deg, color-mix(in srgb, ${color} 12%, transparent), color-mix(in srgb, ${color} 3%, transparent))`,
        border: `1px solid color-mix(in srgb, ${color} 20%, transparent)`,
        color: color,
      }}
    >
      {IconComponent ? (
        <IconComponent size={size} />
      ) : (
        <span style={{ fontSize: size * 0.5, fontWeight: 700 }}>
          {iconKey?.substring(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

/* ── Individual premium skill card ── */
function SkillCard({ skill, color, delay, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
      className="skill-card-premium"
      style={{
        '--card-accent': color,
      }}
    >
      {/* Glow border on hover */}
      <div className="skill-card-glow" style={{ background: `color-mix(in srgb, ${color} 8%, transparent)` }} />

      {/* Top: icon + ring */}
      <div className="skill-card-header">
        <div className="skill-ring-wrapper">
          <CircularProgress level={skill.level} color={color} size={64} strokeWidth={3} />
          <div className="skill-ring-label" style={{ color }}>
            {skill.level}
          </div>
        </div>
        <SkillIcon iconKey={skill.icon} color={color} size={24} />
      </div>

      {/* Name */}
      <h4 className="skill-card-name">{skill.name}</h4>

      {/* Level bar */}
      <div className="skill-mini-bar-track">
        <motion.div
          className="skill-mini-bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: delay + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            background: `linear-gradient(90deg, ${color}, color-mix(in srgb, ${color} 60%, transparent))`,
            boxShadow: `0 0 10px color-mix(in srgb, ${color} 25%, transparent)`,
          }}
        />
      </div>

      {/* Level label */}
      <span className="skill-level-label" style={{ color: color, opacity: 0.85 }}>
        {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Advanced' : skill.level >= 70 ? 'Proficient' : 'Intermediate'}
      </span>
    </motion.div>
  );
}

/* ── Category card for the sidebar ── */
function CategoryButton({ cat, index, isActive, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="category-btn"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      style={{
        '--cat-color': cat.color,
        background: isActive ? `color-mix(in srgb, ${cat.color} 8%, transparent)` : 'transparent',
        borderColor: isActive ? cat.color : 'var(--color-border)',
        color: isActive ? cat.color : 'var(--color-text-secondary)',
        boxShadow: isActive ? `0 0 25px color-mix(in srgb, ${cat.color} 12%, transparent), inset 0 0 30px color-mix(in srgb, ${cat.color} 4%, transparent)` : 'none',
      }}
    >
      {/* Active indicator dot */}
      <span
        className="category-dot"
        style={{
          background: isActive ? cat.color : 'var(--color-text-muted)',
          boxShadow: isActive ? `0 0 8px ${cat.color}` : 'none',
        }}
      />
      <span className="category-label">{cat.title}</span>
      <span className="category-count">{cat.skills.length}</span>
    </motion.button>
  );
}

/* ── Scrolling tech marquee ── */
function TechMarquee() {
  const allSkills = skillCategories.flatMap((cat) =>
    cat.skills.map((s) => ({ ...s, color: cat.color }))
  );
  // duplicate for seamless loop
  const doubled = [...allSkills, ...allSkills];

  return (
    <div className="marquee-wrapper">
      <div className="marquee-fade-left" />
      <div className="marquee-fade-right" />
      <motion.div
        className="marquee-track"
        animate={{ x: [0, -(allSkills.length * 160)] }}
        transition={{
          duration: allSkills.length * 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {doubled.map((skill, i) => (
          <div
            key={`${skill.name}-${i}`}
            className="marquee-pill"
            style={{
              borderColor: `color-mix(in srgb, ${skill.color} 20%, transparent)`,
              color: skill.color,
            }}
          >
          {(() => {
              const Icon = skillIconMap[skill.icon];
              return Icon ? (
                <Icon size={16} style={{ flexShrink: 0 }} />
              ) : (
                <span
                  className="marquee-pill-dot"
                  style={{ background: skill.color, boxShadow: `0 0 6px ${skill.color}` }}
                />
              );
            })()}
            {skill.name}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ── Main Skills Component ── */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const activeCat = skillCategories[activeCategory];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: 'var(--color-bg-primary)' }}
    >
      {/* Decorative background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, color-mix(in srgb, ${activeCat.color} 4%, transparent) 0%, transparent 70%)`,
          transition: 'background 0.8s ease',
        }}
      />

      <div className="section-container relative z-10">
        <SectionHeading title="Tech Stack" subtitle="// my skills" />

        {/* Spacer */}
        <div style={{ height: 'clamp(2.5rem, 4vw, 4rem)' }} />

        {/* Main layout: sidebar + content */}
        <div className="skills-layout">
          {/* Left: Category sidebar */}
          <div className="skills-sidebar">
            <p className="sidebar-label">Categories</p>
            <div className="category-list">
              {skillCategories.map((cat, i) => (
                <CategoryButton
                  key={cat.title}
                  cat={cat}
                  index={i}
                  isActive={activeCategory === i}
                  onClick={() => setActiveCategory(i)}
                />
              ))}
            </div>

            {/* Stats mini card */}
            <motion.div
              className="skills-stats-card"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="stat-row">
                <span className="stat-value" style={{ color: activeCat.color }}>
                  {activeCat.skills.length}
                </span>
                <span className="stat-label">Technologies</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-row">
                <span className="stat-value" style={{ color: activeCat.color }}>
                  {Math.round(
                    activeCat.skills.reduce((a, s) => a + s.level, 0) / activeCat.skills.length
                  )}%
                </span>
                <span className="stat-label">Avg. Proficiency</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Skills grid */}
          <div className="skills-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
              >
                {/* Category title with accent */}
                <div className="skills-content-header">
                  <div className="content-header-line" style={{ background: activeCat.color }} />
                  <h3 className="content-header-title">
                    {activeCat.title}
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>
                      {' '}— {activeCat.skills.length} skills
                    </span>
                  </h3>
                </div>

                {/* Skills cards grid */}
                <div className="skills-grid">
                  {activeCat.skills.map((skill, i) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      color={activeCat.color}
                      delay={i * 0.07}
                      index={i}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Spacer before marquee */}
        <div style={{ height: 'clamp(4rem, 6vw, 6rem)' }} />

        {/* Bottom: scrolling marquee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p
            className="text-center text-sm font-mono tracking-widest mb-6"
            style={{ color: 'var(--color-text-muted)' }}
          >
            ALL TECHNOLOGIES
          </p>
          <TechMarquee />
        </motion.div>
      </div>
    </section>
  );
}
