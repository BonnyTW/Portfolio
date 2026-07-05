import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { testimonials } from '../../data/portfolioData';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" style={{ background: 'var(--color-bg-secondary)' }}>
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="section-container relative z-10">
        <SectionHeading title="Testimonials" subtitle="// what they say" />
        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div key={current} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.4 }}>
                <div className="glass-card p-8 md:p-10 text-center">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <FiStar key={i} className="w-5 h-5 fill-current" style={{ color: '#f59e0b' }} />
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="text-lg md:text-xl leading-relaxed mb-8 italic" style={{ color: 'var(--color-text-secondary)' }}>
                    "{testimonials[current].content}"
                  </p>
                  {/* Avatar + Name */}
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                      style={{ background: 'var(--color-primary)', color: 'white' }}>
                      {testimonials[current].name[0]}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>{testimonials[current].name}</p>
                      <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{testimonials[current].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button onClick={prev} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              className="p-3 rounded-xl border cursor-pointer" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
              <FiChevronLeft size={20} />
            </motion.button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className="w-2 h-2 rounded-full transition-all cursor-pointer"
                  style={{ background: i === current ? 'var(--color-primary)' : 'var(--color-bg-tertiary)', boxShadow: i === current ? '0 0 8px var(--color-primary)' : 'none' }} />
              ))}
            </div>
            <motion.button onClick={next} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              className="p-3 rounded-xl border cursor-pointer" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
              <FiChevronRight size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
