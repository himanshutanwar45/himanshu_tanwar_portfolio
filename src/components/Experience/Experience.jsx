import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiCalendar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { experience } from '../../data/portfolioData';

const variants = {
  enter: (d) => ({ x: d > 0 ? 300 : -300, opacity: 0, scale: 0.9 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (d) => ({ x: d > 0 ? -300 : 300, opacity: 0, scale: 0.9 }),
};

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.07 });
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (idx) => {
    setDir(idx > active ? 1 : -1);
    setActive(idx);
  };
  const next = () => { if (active < experience.length - 1) go(active + 1); };
  const prev = () => { if (active > 0) go(active - 1); };

  return (
    <section id="experience" className="bg-white py-24 lg:py-32">
      <div ref={ref} className="max-w-6xl mx-auto px-5">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="sec-label">04. Experience</span>
          <div className="section-divider mb-4" />
          <h2 className="font-display font-black text-slate-900 text-4xl md:text-5xl mt-4">
            Career <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-slate-600 text-sm mt-3 max-w-xl">
            9+ years across 4 companies — from SQL Developer to Senior SQL Developer building enterprise solutions.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Navigation dots + arrows */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2 items-center">
              {experience.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className="h-2.5 rounded-full transition-all duration-300"
                  style={
                    i === active
                      ? { width: 32, background: experience[active].color }
                      : { width: 10, background: '#e2e8f0' }
                  }
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                disabled={active === 0}
                className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <FiChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                disabled={active === experience.length - 1}
                className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <FiChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Sliding card */}
          <div className="overflow-hidden">
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={active}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="card rounded-2xl overflow-hidden"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ background: `linear-gradient(90deg, ${experience[active].color}, ${experience[active].color}88)` }}
                />

                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <h3 className="font-display font-bold text-slate-900 text-2xl leading-tight">
                        {experience[active].role}
                      </h3>
                      <p className="font-semibold text-lg mt-1" style={{ color: experience[active].color }}>
                        {experience[active].company}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5 text-right">
                      <div className="flex items-center gap-1.5 text-slate-600 text-xs font-mono-c justify-end">
                        <FiCalendar size={11} /> {experience[active].duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600 text-xs font-mono-c justify-end">
                        <FiMapPin size={11} /> {experience[active].location}
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {experience[active].description}
                  </p>

                  <div className="mb-5">
                    <p className="font-mono-c text-[10px] text-slate-600 uppercase tracking-widest mb-3">
                      Key Responsibilities
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {experience[active].responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2 text-slate-700 text-xs leading-relaxed">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: experience[active].color }}
                          />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100">
                    {experience[active].tech.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="px-6 md:px-8 pb-4 font-mono-c text-[10px] text-slate-400">
                  {active + 1} / {experience.length}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
