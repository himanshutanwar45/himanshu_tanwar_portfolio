import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowRight, FiLinkedin, FiMapPin } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

const TECH_PILLS = ['MS SQL Server', 'T-SQL', 'SSIS', 'Crystal Reports', 'Python', 'SAP B1'];


export default function Hero() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const typingSeq = personalInfo.typingTexts.flatMap((t) => [t, 2200]);

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div
          className="absolute -bottom-24 -left-24 w-[440px] h-[440px] rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#64748b" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

      </div>

      <div className="relative max-w-6xl mx-auto px-5 py-16 w-full" style={{ zIndex: 1 }}>
        <div className="max-w-2xl">

          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6"
            >
              <span className="badge-avail">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {personalInfo.availability}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="font-display font-black text-slate-900 leading-[1.05] mb-4">
                <span className="block text-[52px] md:text-[64px] lg:text-[70px]">Himanshu</span>
                <span className="block text-[52px] md:text-[64px] lg:text-[70px] text-gradient">Tanwar</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mb-5"
            >
              <p className="font-mono-c text-sky-600 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
                Senior SQL Developer · 9+ Years of Impact
              </p>
              <div className="flex items-center gap-2">
                <span className="text-violet-500 font-mono-c">›</span>
                <TypeAnimation
                  sequence={typingSeq}
                  speed={55}
                  repeat={Infinity}
                  className="font-mono-c text-sm text-slate-700"
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="text-slate-700 text-base leading-relaxed mb-2 max-w-[480px]"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-1.5 text-slate-600 text-xs font-mono-c mb-7"
            >
              <FiMapPin size={11} />
              {personalInfo.location}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <button onClick={() => goTo('projects')} className="btn-primary">
                View Projects <FiArrowRight size={14} />
              </button>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <FiLinkedin size={14} />
                LinkedIn
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {TECH_PILLS.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="flex gap-6"
            >
              {personalInfo.stats.map((s) => (
                <div key={s.label}>
                  <span className="font-display font-bold text-2xl text-gradient leading-none">{s.value}</span>
                  <p className="font-mono-c text-[10px] text-slate-500 mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1"
        >
          <span className="font-mono-c text-[10px] text-slate-600 uppercase tracking-widest">Scroll</span>
          <div className="w-px h-7 bg-gradient-to-b from-slate-300 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
