import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

const NAV_LINKS = [
  { label: 'About',          href: '#about' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Experience',     href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
];

const SOCIALS = [
  { icon: FiGithub,   href: personalInfo.github,   label: 'GitHub'   },
  { icon: FiLinkedin, href: personalInfo.linkedin,  label: 'LinkedIn' },
  { icon: FiTwitter,  href: personalInfo.twitter,   label: 'Twitter'  },
];

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  const sendMail = () => {
    const u = ['himanshutanwar45', 'gmail.com'].join('@');
    const subject = encodeURIComponent('Hiring Inquiry – <Company Name> | Senior SQL Developer');
    const body = encodeURIComponent(
      'Hi Himanshu,\n\nI came across your portfolio and I\'m impressed with your work in SQL development and data automation.\n\nI\'d love to discuss a potential opportunity with you.\n\nLooking forward to hearing from you!\n\nBest regards,'
    );
    window.location.href = `mailto:${u}?subject=${subject}&body=${body}`;
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-5 pt-16 pb-8">

        <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-slate-800">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-mono-c font-bold"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                HT
              </div>
              <span className="font-display font-bold text-base text-white tracking-tight">
                Himanshu Tanwar
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-5">
              Senior SQL Developer · 9+ years building data solutions that drive business outcomes.
              Based in New Delhi, India.
            </p>
            <motion.button
              onClick={sendMail}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700
                         hover:border-sky-500/50 hover:text-sky-400 text-slate-300 text-xs font-mono-c
                         font-semibold rounded-xl transition-all duration-200"
              whileHover={{ y: -1 }}
            >
              <FiMail size={13} />
              Send Email
            </motion.button>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono-c text-[10px] text-slate-500 uppercase tracking-widest mb-5">Navigation</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(href)}
                  className="text-left text-slate-400 hover:text-sky-400 text-sm transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono-c text-[10px] text-slate-500 uppercase tracking-widest mb-5">Connect</h4>
            <div className="flex gap-2.5 mb-5">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 text-slate-400
                             hover:text-sky-400 hover:border-sky-500/50 flex items-center justify-center
                             transition-all duration-200"
                  whileHover={{ y: -2 }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono-c text-xs text-slate-400">Open to opportunities</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Himanshu Tanwar · All rights reserved
          </p>
          <div className="flex items-center gap-4">
            <p className="text-slate-600 text-xs font-mono-c">Built with React &amp; Tailwind CSS</p>
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 text-slate-400
                         hover:text-sky-400 hover:border-sky-500/50 flex items-center justify-center
                         transition-all"
              whileHover={{ y: -2 }}
              title="Back to top"
            >
              <FiArrowUp size={14} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
