import { motion } from 'framer-motion';
import { personalInfo, navLinks } from '../../data/portfolioData';
import { FiGithub, FiLinkedin, FiHeart, FiArrowUp, FiCode } from 'react-icons/fi';
import { FaTelegram, FaXTwitter } from 'react-icons/fa6';

const socialLinks = [
  { icon: FiGithub,   href: personalInfo.socialLinks.github,   label: 'GitHub',   color: '#f0f0f0' },
  { icon: FiLinkedin, href: personalInfo.socialLinks.linkedin,  label: 'LinkedIn', color: '#0a66c2' },
  { icon: FaTelegram, href: personalInfo.socialLinks.telegram,  label: 'Telegram', color: '#26a5e4' },
  { icon: FaXTwitter, href: personalInfo.socialLinks.twitter,   label: 'Twitter',  color: '#e7e7e7' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="footer-root">
      {/* Top glow line */}
      <div className="footer-glow-line" />

      <div className="footer-inner">
        {/* Main grid */}
        <div className="footer-grid">
          {/* Brand */}
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="footer-logo">
              <span className="gradient-text">&lt;</span>
              <span style={{ color: 'var(--color-text-primary)' }}>{personalInfo.firstName}</span>
              <span className="gradient-text">/&gt;</span>
            </div>
            <p className="footer-tagline">{personalInfo.tagline}</p>
            <p className="footer-role">
              <FiCode size={13} />
              {personalInfo.role}
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="footer-section-label">Navigation</h4>
            <ul className="footer-nav-list">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <motion.a
                    href={`#${l.id}`}
                    className="footer-nav-link"
                    whileHover={{ x: 5, color: 'var(--color-primary-light)' }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="footer-nav-arrow">›</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="footer-section-label">Connect</h4>
            <div className="footer-social-grid">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-item"
                  whileHover={{
                    color: s.color,
                    borderColor: s.color,
                    boxShadow: `0 0 16px ${s.color}25`,
                    y: -3,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <s.icon size={16} />
                  <span>{s.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {year}{' '}
            <span style={{ color: 'var(--color-primary-light)' }}>{personalInfo.name}</span>
            {' · '}Built with{' '}
            <FiHeart
              size={12}
              style={{ color: 'var(--color-accent)', display: 'inline', verticalAlign: 'middle' }}
            />
            {' '}and React
          </p>

          <motion.button
            onClick={scrollToTop}
            className="footer-back-top"
            whileHover={{
              y: -3,
              boxShadow: 'var(--glow-primary)',
              borderColor: 'var(--color-primary)',
              transition: { duration: 0.25 },
            }}
            whileTap={{ scale: 0.9 }}
          >
            <FiArrowUp size={16} />
            <span>Back to top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
