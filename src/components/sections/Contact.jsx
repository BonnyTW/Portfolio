import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { personalInfo, contactInfo } from '../../data/portfolioData';
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheck, FiAlertCircle, FiArrowRight, FiPhone, FiInstagram } from 'react-icons/fi';
import { FaTelegram, FaXTwitter } from 'react-icons/fa6';

const socialLinks = [
  { icon: FiGithub,   href: personalInfo.socialLinks.github,    label: 'GitHub',   color: '#f0f0f0' },
  { icon: FiLinkedin, href: personalInfo.socialLinks.linkedin,   label: 'LinkedIn', color: '#0a66c2' },
  { icon: FaTelegram, href: personalInfo.socialLinks.telegram,   label: 'Telegram', color: '#26a5e4' },
  { icon: FaXTwitter, href: personalInfo.socialLinks.twitter,    label: 'Twitter',  color: '#e7e7e7' },
  { icon: FiInstagram, href: personalInfo.socialLinks.instagram,  label: 'Instagram', color: '#e1306c' },
];

function FloatingInput({ label, name, type = 'text', value, onChange, placeholder, required }) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;

  return (
    <div className="contact-field">
      <input
        type={type}
        name={name}
        required={required}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={focused || filled ? placeholder : ''}
        className="contact-input"
        style={{
          borderColor: focused ? 'var(--color-primary)' : 'var(--color-border)',
          boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.12)' : 'none',
        }}
      />
      <label
        className="contact-label"
        style={{
          top: focused || filled ? '-0.55rem' : '1rem',
          fontSize: focused || filled ? '0.72rem' : '0.9rem',
          color: focused ? 'var(--color-primary)' : 'var(--color-text-muted)',
          background: focused || filled ? 'var(--color-bg-secondary)' : 'transparent',
        }}
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({ label, name, value, onChange, placeholder, required }) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;

  return (
    <div className="contact-field">
      <textarea
        name={name}
        required={required}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={focused || filled ? placeholder : ''}
        rows={5}
        className="contact-input contact-textarea"
        style={{
          borderColor: focused ? 'var(--color-primary)' : 'var(--color-border)',
          boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.12)' : 'none',
        }}
      />
      <label
        className="contact-label"
        style={{
          top: focused || filled ? '-0.55rem' : '1rem',
          fontSize: focused || filled ? '0.72rem' : '0.9rem',
          color: focused ? 'var(--color-primary)' : 'var(--color-text-muted)',
          background: focused || filled ? 'var(--color-bg-secondary)' : 'transparent',
        }}
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const handleChange = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(contactInfo.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: 'var(--color-bg-secondary)' }}
    >
      {/* Background glows */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-primary)/0.06, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-secondary)/0.05, transparent 70%)' }}
      />

      <div className="section-container relative z-10">
        <SectionHeading title="Get In Touch" subtitle="// contact me" />

        <div style={{ height: 'clamp(2rem, 4vw, 4rem)' }} />

        <div className="contact-layout">
          {/* ── Left Panel ── */}
          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Tagline */}
            <div>
              <p className="text-xs font-mono tracking-widest mb-3" style={{ color: 'var(--color-primary-light)' }}>
                LET'S COLLABORATE
              </p>
              <h3 className="contact-panel-title">
                Have a project in mind?
              </h3>
              <p className="contact-panel-sub">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
              </p>
            </div>

            {/* Contact details */}
            <div className="contact-details-list">
              {[
                { icon: FiMail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
                { icon: FiPhone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone}` },
                { icon: FiMapPin, label: 'Location', value: contactInfo.location },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href || undefined}
                  className="contact-detail-item"
                  whileHover={{ x: 6, transition: { duration: 0.25 } }}
                >
                  <div className="contact-detail-icon">
                    <item.icon size={18} style={{ color: 'var(--color-primary-light)' }} />
                  </div>
                  <div>
                    <p className="contact-detail-label">{item.label}</p>
                    <p className="contact-detail-value">{item.value}</p>
                  </div>
                  {item.href && (
                    <FiArrowRight size={14} className="contact-detail-arrow" />
                  )}
                </motion.a>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-mono tracking-widest mb-4" style={{ color: 'var(--color-text-muted)' }}>
                FIND ME ON
              </p>
              <div className="contact-socials">
                {socialLinks.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    title={s.label}
                    whileHover={{
                      y: -4,
                      borderColor: s.color,
                      color: s.color,
                      boxShadow: `0 0 20px ${s.color}30`,
                      transition: { duration: 0.25 },
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <s.icon size={18} />
                    <span className="contact-social-label">{s.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Form header */}
              <div className="contact-form-header">
                <h4 className="contact-form-title">Send a message</h4>
                <p className="contact-form-sub">I'll get back to you within 24 hours.</p>
              </div>

              {/* Fields */}
              <div className="contact-form-grid">
                <FloatingInput
                  label="Your Name" name="name" value={formData.name}
                  onChange={handleChange} placeholder="Bonny Tilahun" required
                />
                <FloatingInput
                  label="Email Address" name="email" type="email" value={formData.email}
                  onChange={handleChange} placeholder="you@email.com" required
                />
              </div>
              <FloatingInput
                label="Subject" name="subject" value={formData.subject}
                onChange={handleChange} placeholder="Project idea or collaboration" required
              />
              <FloatingTextarea
                label="Message" name="message" value={formData.message}
                onChange={handleChange} placeholder="Tell me about your project..." required
              />

              {/* Status message */}
              {status && status !== 'sending' && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="contact-status"
                  style={{
                    background: status === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                    borderColor: status === 'success' ? '#10b981' : '#ef4444',
                    color: status === 'success' ? '#10b981' : '#ef4444',
                  }}
                >
                  {status === 'success' ? <FiCheck size={16} /> : <FiAlertCircle size={16} />}
                  {status === 'success'
                    ? 'Message sent! I\'ll be in touch soon.'
                    : 'Something went wrong. Please try again.'}
                </motion.div>
              )}

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className="contact-submit"
                whileHover={status !== 'sending' ? { scale: 1.02 } : {}}
                whileTap={status !== 'sending' ? { scale: 0.98 } : {}}
              >
                <motion.span
                  className="contact-submit-shimmer"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: 'linear' }}
                />
                <span className="contact-submit-content">
                  {status === 'sending' ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="inline-block"
                      >
                        ◌
                      </motion.span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={17} />
                      Send Message
                    </>
                  )}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
