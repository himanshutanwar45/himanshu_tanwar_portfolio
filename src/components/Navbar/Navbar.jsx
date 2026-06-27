import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FiDownload } from 'react-icons/fi';
import { useScrollProgress, useActiveSection } from '../../hooks/useScrollProgress';
import { generateResumePDF } from '../../utils/generateResumePDF';

const NAV_LINKS = [
  { label: 'About',          href: '#about' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Experience',     href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
];
const SECTIONS = ['about', 'skills', 'projects', 'experience', 'certifications'];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const progress = useScrollProgress();
  const active   = useActiveSection(SECTIONS);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const goTo = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePDF = async () => {
    setPdfLoading(true);
    await new Promise((r) => setTimeout(r, 80));
    generateResumePDF();
    setPdfLoading(false);
  };

  const hireMail = () => {
    const u = ['himanshutanwar45', 'gmail.com'].join('@');
    const subject = encodeURIComponent('Hiring Inquiry – <Company Name> | Senior SQL Developer');
    const body = encodeURIComponent(
      'Hi Himanshu,\n\nI came across your portfolio and I\'m impressed with your work in SQL development and data automation.\n\nI\'d love to discuss a potential opportunity with you.\n\nLooking forward to hearing from you!\n\nBest regards,'
    );
    window.location.href = `mailto:${u}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] bg-gray-100">
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #0ea5e9, #8b5cf6)' }}
        />
      </div>

      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">

          {/* Logo */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group"
            whileTap={{ scale: 0.97 }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-mono-c font-bold shadow-sm"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
            >
              HT
            </div>
            <span
              className="font-display font-bold text-base text-slate-900 tracking-tight
                         group-hover:text-sky-600 transition-colors"
            >
              Himanshu Tanwar
            </span>
          </motion.button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const id       = href.slice(1);
              const isActive = active === id;
              return (
                <button
                  key={label}
                  onClick={() => goTo(href)}
                  className={`relative px-3 py-1.5 text-sm rounded-lg transition-all duration-150 font-medium ${
                    isActive
                      ? 'text-sky-600'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-bg"
                      className="absolute inset-0 bg-sky-50 border border-sky-100 rounded-lg"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Hire Me + PDF */}
          <div className="hidden md:flex items-center gap-2">
            <motion.button
              onClick={handlePDF}
              disabled={pdfLoading}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl border border-violet-300 bg-violet-50 text-violet-700 hover:bg-violet-100 transition-colors disabled:opacity-60"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              {pdfLoading
                ? <span className="w-3 h-3 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                : <FiDownload size={13} />
              }
              PDF
            </motion.button>
            <motion.button
              onClick={hireMail}
              className="px-4 py-2 text-sm font-display font-bold text-white rounded-xl shadow-sm
                         hover:opacity-90 transition-all"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              Hire Me
            </motion.button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="md:hidden p-2 rounded-xl border border-gray-200 bg-white text-slate-700 shadow-sm"
          >
            {menuOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="fixed top-[68px] inset-x-4 z-40 bg-white border border-gray-200 rounded-2xl p-4 shadow-xl"
          >
            <div className="flex flex-col gap-1 mb-3">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => goTo(href)}
                  className="text-left px-4 py-2.5 rounded-xl text-sm text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-all"
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handlePDF}
                disabled={pdfLoading}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold rounded-xl border border-violet-300 bg-violet-50 text-violet-700 hover:bg-violet-100 transition-colors disabled:opacity-60"
              >
                {pdfLoading
                  ? <span className="w-3 h-3 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                  : <FiDownload size={13} />
                }
                PDF
              </button>
              <button
                onClick={hireMail}
                className="flex-1 py-2.5 text-sm font-display font-bold text-white rounded-xl shadow-sm"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
