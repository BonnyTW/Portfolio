import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { projects } from '../../data/portfolioData';
import { FiGithub, FiX, FiArrowUpRight, FiFolder, FiCode, FiLayers } from 'react-icons/fi';

/* ── Category icon mapping ── */
const categoryIcons = {
  'Full-Stack': FiLayers,
  'Networking': FiCode,
  'IoT': FiCode,
  'Frontend': FiCode,
};

/* ── Decorative project number ── */
function ProjectNumber({ index, color }) {
  return (
    <span
      className="project-number"
      style={{ color: color }}
    >
      {String(index + 1).padStart(2, '0')}
    </span>
  );
}

/* ── Individual project card — premium glassmorphism design ── */
function ProjectCard({ project, index, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="project-card"
      whileHover={{
        y: -10,
        transition: { duration: 0.35, ease: 'easeOut' },
      }}
      style={{ '--project-color': project.color }}
    >
      {/* Animated border glow */}
      <div className="project-card-border" />

      {/* Top accent line */}
      <div
        className="project-card-accent-line"
        style={{ background: 'linear-gradient(90deg, var(--project-color), transparent)' }}
      />

      {/* Preview area with abstract visual */}
      <div className="project-card-preview">
        {/* Background decoration */}
        <div
          className="project-preview-bg"
          style={{
            background: `radial-gradient(circle at 30% 40%, color-mix(in srgb, var(--project-color) 8%, transparent), transparent 60%),
                         radial-gradient(circle at 80% 70%, color-mix(in srgb, var(--project-color) 6%, transparent), transparent 50%)`,
          }}
        />

        {/* Grid pattern */}
        <div className="project-preview-grid" />

        {/* Large decorative number */}
        <ProjectNumber index={index} color={project.color} />

        {/* Icon cluster */}
        <motion.div
          className="project-icon-cluster"
          animate={isHovered ? { scale: 1.08, rotate: 3 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <div
            className="project-icon-main"
            style={{
              background: 'linear-gradient(135deg, color-mix(in srgb, var(--project-color) 15%, transparent), color-mix(in srgb, var(--project-color) 3%, transparent))',
              border: '1px solid color-mix(in srgb, var(--project-color) 20%, transparent)',
              color: 'var(--project-color)',
            }}
          >
            <FiFolder size={28} />
          </div>
        </motion.div>

        {/* Floating particles */}
        <motion.div
          className="project-particle p1"
          style={{ background: project.color }}
          animate={isHovered
            ? { y: [0, -8, 0], opacity: [0.4, 0.8, 0.4] }
            : { y: 0, opacity: 0.3 }
          }
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="project-particle p2"
          style={{ background: project.color }}
          animate={isHovered
            ? { y: [0, -12, 0], opacity: [0.3, 0.7, 0.3] }
            : { y: 0, opacity: 0.2 }
          }
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
        />
        <motion.div
          className="project-particle p3"
          style={{ background: project.color }}
          animate={isHovered
            ? { y: [0, -6, 0], opacity: [0.5, 0.9, 0.5] }
            : { y: 0, opacity: 0.25 }
          }
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.6 }}
        />

        {/* Featured badge */}
        {project.featured && (
          <div
            className="project-featured-badge"
            style={{
              background: 'color-mix(in srgb, var(--project-color) 10%, transparent)',
              color: 'var(--project-color)',
              borderColor: 'color-mix(in srgb, var(--project-color) 20%, transparent)',
            }}
          >
            <span className="featured-dot" style={{ background: project.color }} />
            Featured
          </div>
        )}

        {/* Hover CTA overlay */}
        <motion.div
          className="project-hover-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="project-hover-cta"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isHovered
              ? { scale: 1, opacity: 1 }
              : { scale: 0.8, opacity: 0 }
            }
            transition={{ duration: 0.3, delay: 0.1 }}
            style={{ background: project.color }}
          >
            View Details
            <FiArrowUpRight size={16} />
          </motion.div>
        </motion.div>
      </div>

      {/* Content area */}
      <div className="project-card-content">
        {/* Category tag */}
        <div className="project-category-row">
          <span
            className="project-category-tag"
            style={{ color: project.color }}
          >
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="project-title">{project.title}</h3>

        {/* Description */}
        <p className="project-description">{project.description}</p>

        {/* Tech stack */}
        <div className="project-tech-row">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="project-tech-pill"
              style={{
                '--tech-color': project.color,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom action row */}
        <div className="project-action-row">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github-link"
            style={{ '--link-color': project.color }}
            onClick={(e) => e.stopPropagation()}
          >
            <FiGithub size={16} />
            <span>Source Code</span>
          </a>
          <span className="project-arrow" style={{ color: project.color }}>
            <FiArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Expanded project modal ── */
function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 backdrop-blur-xl"
        style={{ background: 'rgba(5,5,16,0.9)' }}
      />

      {/* Modal card */}
      <motion.div
        initial={{ scale: 0.92, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button onClick={onClose} className="project-modal-close">
          <FiX size={20} />
        </button>

        {/* Modal header with gradient */}
        <div
          className="project-modal-header"
          style={{
            background: `linear-gradient(135deg, color-mix(in srgb, ${project.color} 10%, transparent), color-mix(in srgb, ${project.color} 2%, transparent), var(--color-bg-tertiary))`,
          }}
        >
          <div className="absolute inset-0 project-preview-grid opacity-40" />
          <div className="relative z-10 flex items-center gap-5">
            <div
              className="project-modal-icon"
              style={{
                background: `color-mix(in srgb, ${project.color} 12%, transparent)`,
                border: `1px solid color-mix(in srgb, ${project.color} 25%, transparent)`,
                color: project.color,
              }}
            >
              <FiFolder size={32} />
            </div>
            <div>
              <span
                className="text-xs font-mono uppercase tracking-widest"
                style={{ color: project.color }}
              >
                {project.category}
              </span>
              <h3 className="project-modal-title">{project.title}</h3>
            </div>
          </div>
        </div>

        {/* Modal body */}
        <div className="project-modal-body">
          {/* Description */}
          <div className="project-modal-section">
            <h4 className="project-modal-label">About This Project</h4>
            <p className="project-modal-text">{project.longDescription}</p>
          </div>

          {/* Tech stack */}
          <div className="project-modal-section">
            <h4 className="project-modal-label">Technologies Used</h4>
            <div className="project-modal-tech-grid">
              {project.techStack.map((tech) => (
                <div
                  key={tech}
                  className="project-modal-tech-item"
                  style={{
                    background: `color-mix(in srgb, ${project.color} 8%, transparent)`,
                    borderColor: `color-mix(in srgb, ${project.color} 15%, transparent)`,
                    color: project.color,
                  }}
                >
                  <FiCode size={14} />
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="project-modal-actions">
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-modal-btn"
              style={{
                background: project.color,
                color: 'white',
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiGithub size={18} />
              View on GitHub
              <FiArrowUpRight size={16} />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Filter pill ── */
function FilterPill({ label, isActive, onClick, index }) {
  return (
    <motion.button
      onClick={onClick}
      className="project-filter-pill"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {isActive && (
        <motion.div
          layoutId="activeFilter"
          className="project-filter-active-bg"
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        />
      )}
      <span className={`project-filter-label ${isActive ? 'active' : ''}`}>
        {label}
      </span>
    </motion.button>
  );
}

/* ── Main Projects Section ── */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: 'var(--color-bg-secondary)' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 project-preview-grid opacity-20" />
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--color-primary)/0.04, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--color-secondary)/0.03, transparent 70%)',
        }}
      />

      <div className="section-container relative z-10">
        <SectionHeading title="My Projects" subtitle="// selected work" />

        {/* Spacer */}
        <div style={{ height: 'clamp(1.5rem, 3vw, 3rem)' }} />

        {/* Filter pills */}
        <div className="project-filters">
          {categories.map((cat, i) => (
            <FilterPill
              key={cat}
              label={cat}
              isActive={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
              index={i}
            />
          ))}
        </div>

        {/* Spacer */}
        <div style={{ height: 'clamp(2rem, 4vw, 4rem)' }} />

        {/* Project count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="project-count-label"
        >
          Showing <span style={{ color: 'var(--color-primary-light)' }}>{filteredProjects.length}</span> project{filteredProjects.length !== 1 ? 's' : ''}
        </motion.p>

        {/* Projects Grid */}
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
