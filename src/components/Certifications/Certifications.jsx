import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiCalendar, FiExternalLink } from 'react-icons/fi';
import { certifications, education } from '../../data/portfolioData';

const CERT_COLORS = ['#0ea5e9', '#8b5cf6'];

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="bg-slate-50 py-24 lg:py-32">
      <div ref={ref} className="max-w-6xl mx-auto px-5">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="sec-label">05. Certifications</span>
          <div className="section-divider mb-4" />
          <h2 className="font-display font-black text-slate-900 text-4xl md:text-5xl mt-4">
            Education &amp; <span className="text-gradient">Credentials</span>
          </h2>
          <p className="text-slate-600 text-sm mt-3 max-w-xl">
            Formal education and professional certifications that underpin my expertise in data and technology.
          </p>
        </motion.div>

        {/* Education cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {education.map((edu, i) => {
            const color = '#8b5cf6';
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 70, rotate: -7, scale: 0.85 }}
                animate={inView ? { opacity: 1, y: 0, rotate: 0, scale: 1 } : {}}
                transition={{ type: 'spring', stiffness: 160, damping: 16, delay: i * 0.18 }}
                className="card rounded-2xl overflow-hidden group"
              >
                <div className="h-1.5 w-full" style={{ background: 'linear-gradient(90deg, #8b5cf6, #0ea5e9)' }} />
                <div className="p-6 flex gap-4 items-start">
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={inView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ type: 'spring', stiffness: 200, damping: 14, delay: i * 0.18 + 0.2 }}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}14` }}
                  >
                    <FiAward size={22} style={{ color }} />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-slate-900 text-base leading-tight mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold mb-2" style={{ color }}>{edu.institution}</p>
                    <div className="flex items-center gap-1.5 text-slate-600 text-xs font-mono-c">
                      <FiCalendar size={11} />
                      {edu.year}
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-5">
                  <div
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono-c font-medium"
                    style={{ backgroundColor: `${color}0d`, color }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                    Academic Degree · {edu.year.split('–')[1]?.trim() || edu.year}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Cert cards */}
          {certifications.map((cert, i) => {
            const color = CERT_COLORS[(education.length + i) % CERT_COLORS.length];
            const idx   = education.length + i;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 70, rotate: idx % 2 === 0 ? -7 : 7, scale: 0.85 }}
                animate={inView ? { opacity: 1, y: 0, rotate: 0, scale: 1 } : {}}
                transition={{ type: 'spring', stiffness: 160, damping: 16, delay: idx * 0.18 }}
                className="card rounded-2xl overflow-hidden group"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ background: `linear-gradient(90deg, ${color}, #8b5cf6)` }}
                />
                <div className="p-6 flex gap-4 items-start">
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={inView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ type: 'spring', stiffness: 200, damping: 14, delay: idx * 0.18 + 0.2 }}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}14` }}
                  >
                    <FiAward size={22} style={{ color }} />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-slate-900 text-base leading-tight mb-1">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-semibold mb-2" style={{ color }}>{cert.provider}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-slate-600 text-xs font-mono-c">
                        <FiCalendar size={11} />
                        {cert.date}
                      </div>
                      {cert.url && cert.url !== '#' && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs font-mono-c font-semibold transition-colors"
                          style={{ color }}
                        >
                          View Credential <FiExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-5">
                  <div
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono-c font-medium"
                    style={{ backgroundColor: `${color}0d`, color }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                    Professional Certification · {cert.date}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 p-8 card rounded-2xl text-center"
        >
          <h3 className="font-display font-bold text-slate-900 text-xl mb-2">
            Continuously <span className="text-gradient">Growing</span>
          </h3>
          <p className="text-slate-600 text-sm mb-5 max-w-md mx-auto">
            Always exploring new tools and techniques — from advanced SQL Server features to cloud-based data platforms.
          </p>
          <button
            onClick={() => {
              const u = ['himanshutanwar45', 'gmail.com'].join('@');
              const subject = encodeURIComponent('Hiring Inquiry – <Company Name> | Senior SQL Developer');
              const body = encodeURIComponent(
                'Hi Himanshu,\n\nI came across your portfolio and I\'m impressed with your work in SQL development and data automation.\n\nI\'d love to discuss a potential opportunity with you.\n\nLooking forward to hearing from you!\n\nBest regards,'
              );
              window.location.href = `mailto:${u}?subject=${subject}&body=${body}`;
            }}
            className="btn-primary"
          >
            <FiAward size={14} />
            Get In Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
}
