import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';
import Button from '../ui/Button';
import HeroScene from '../three/HeroScene';
import ParticleField from '../three/ParticleField';
import { FiArrowDown, FiDownload, FiSend } from 'react-icons/fi';

function TypingAnimation({ texts, speed = 80, deleteSpeed = 40, pause = 2000 }) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    let timeout;

    if (!isDeleting && displayText === currentText) {
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentText.substring(0, displayText.length - 1)
              : currentText.substring(0, displayText.length + 1)
          );
        },
        isDeleting ? deleteSpeed : speed
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, speed, deleteSpeed, pause]);

  return (
    <span>
      {displayText}
      <span className="animate-pulse text-[var(--color-primary)]">|</span>
    </span>
  );
}

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'var(--color-bg-primary)' }}
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0" style={{ pointerEvents: 'auto' }}>
        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          dpr={[1, isMobile ? 1.5 : 2]}
          gl={{ antialias: true, alpha: true }}
          style={{ touchAction: 'none' }}
        >
          <Suspense fallback={null}>
            <HeroScene />
            <ParticleField count={isMobile ? 800 : 1500} />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlays - pointer-events:none so clicks pass through to canvas */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, var(--color-bg-primary) 80%)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-40 z-[1]"
        style={{
          background: `linear-gradient(transparent, var(--color-bg-primary))`,
          pointerEvents: 'none',
        }}
      />

      {/* Content - pointer-events:none on container, auto on interactive children */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto" style={{ pointerEvents: 'none' }}>
        {/* Code tag */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm font-mono tracking-widest mb-6"
          style={{ color: 'var(--color-primary-light)' }}
        >
          &lt;hello world /&gt;
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          <span style={{ color: 'var(--color-text-primary)' }}>I'm </span>
          <span className="gradient-text">{personalInfo.name}</span>
        </motion.h1>

        {/* Role with typing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-xl sm:text-2xl md:text-3xl font-medium mb-8 min-h-[2.5rem]"
          style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-heading)' }}
        >
          <TypingAnimation
            texts={[
              personalInfo.role,
              'UI/UX Enthusiast',
              'Problem Solver',
              'Creative Developer',
            ]}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-14"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-wrap items-center justify-center gap-4"
          style={{ pointerEvents: 'auto' }}
        >
          <Button variant="primary" size="lg" onClick={scrollToProjects} icon={FiArrowDown}>
            View Projects
          </Button>
          <Button variant="secondary" size="lg" onClick={scrollToContact} icon={FiSend}>
            Contact Me
          </Button>
          <Button
            variant="ghost"
            size="lg"
            href={personalInfo.resumeUrl}
            icon={FiDownload}
            download
          >
            Download CV
          </Button>
        </motion.div>

        {/* 3D interaction hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="text-xs font-mono mt-8 tracking-wider"
          style={{ color: 'var(--color-text-muted)', opacity: 0.6 }}
        >
          🖱️ drag to explore 3D
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>
            scroll
          </span>
          <div
            className="w-5 h-8 rounded-full border-2 flex justify-center pt-1.5"
            style={{ borderColor: 'var(--color-border-hover)' }}
          >
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-1 rounded-full"
              style={{ background: 'var(--color-primary)' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
