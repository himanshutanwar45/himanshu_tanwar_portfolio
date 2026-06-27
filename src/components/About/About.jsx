import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiMail, FiDatabase, FiZap, FiFileText, FiCpu } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

const STRENGTHS = [
  { icon: FiDatabase,  title: 'T-SQL Mastery',       desc: 'Stored Procedures, Views, Functions, Triggers, Indexes — built for scale and reliability.' },
  { icon: FiZap,       title: 'Performance Tuning',   desc: 'Query optimization, server tuning, and execution plan analysis for sub-second response times.' },
  { icon: FiFileText,  title: 'ETL & Compliance',     desc: 'SSIS pipelines, Crystal Reports, GST/TDS automation for financial and compliance reporting.' },
  { icon: FiCpu,       title: 'SAP B1 Consultant',    desc: 'Crystal reporting integration, barcode design, and technical consulting for enterprise ERP.' },
];

const TECH = [
  'MS SQL Server', 'T-SQL', 'SSIS', 'Crystal Reports',
  'Python / Flask', 'SAP Business One', 'Power BI',
  'XML / JSON', 'Stored Procedures', 'Query Optimization',
  'ETL Pipelines', 'Git',
];

const fy = (delay) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.07 });

  const bioLines = personalInfo.bio.split('. ').filter(Boolean);
  const secondParaFragments = [
    'With a passion for clean data architecture',
    'and a track record of reducing manual effort by up to 90%,',
    'I bring real-world impact to every database I touch.',
  ];

  return (
    <section id="about" className="bg-slate-50 py-24 lg:py-32">
      <div ref={ref} className="max-w-6xl mx-auto px-5">

        {/* Section header */}
        <motion.div {...fy(0)} className="mb-14">
          <span className="sec-label">01. About</span>
          <div className="section-divider mb-4" />
          <h2 className="font-display font-black text-slate-900 text-4xl md:text-5xl leading-tight mt-4">
            The Human Behind<br />
            the <span className="text-gradient">Query</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* Left col */}
          <motion.div {...fy(0.12)} className="lg:col-span-2 flex flex-col gap-6">

            {/* Avatar */}
            <div className="relative inline-block">
              <div
                className="w-28 h-28 rounded-2xl flex items-center justify-center text-3xl font-display font-black text-white"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
              >
                HT
              </div>
              <div className="absolute -bottom-2.5 -right-2.5 badge-avail shadow-sm text-[10px] py-1 px-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </div>
            </div>

            {/* Bio text — animated line by line */}
            <div className="overflow-hidden">
              {bioLines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -80 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.65, delay: 0.15 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-slate-600 text-sm leading-relaxed mb-1"
                >
                  {line}{i < bioLines.length - 1 ? '.' : ''}
                </motion.p>
              ))}
            </div>

            {/* Second paragraph — fragment by fragment */}
            <div className="overflow-hidden">
              {secondParaFragments.map((frag, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -80 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.65, delay: 0.3 + 0.15 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-slate-600 text-xs leading-relaxed"
                >
                  {frag}
                </motion.p>
              ))}
            </div>

            {/* Info rows */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5 text-slate-700 text-sm">
                <FiMapPin size={13} className="text-sky-500 flex-shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700 text-sm">
                <FiMail size={13} className="text-sky-500 flex-shrink-0" />
                <button
                  onClick={() => {
                    const u = ['himanshutanwar45', 'gmail.com'].join('@');
                    const subject = encodeURIComponent('Hiring Inquiry – <Company Name> | Senior SQL Developer');
                    const body = encodeURIComponent(
                      'Hi Himanshu,\n\nI came across your portfolio and I\'m impressed with your work in SQL development and data automation.\n\nI\'d love to discuss a potential opportunity with you.\n\nLooking forward to hearing from you!\n\nBest regards,'
                    );
                    window.location.href = `mailto:${u}?subject=${subject}&body=${body}`;
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-sky-50 border border-sky-100
                             text-sky-700 rounded-lg text-xs font-mono-c font-semibold hover:bg-sky-100
                             transition-colors cursor-pointer"
                >
                  Send Email →
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right col */}
          <div className="lg:col-span-3 flex flex-col gap-8">

            {/* Strength cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {STRENGTHS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.2 + i * 0.1 }}
                  className="card rounded-xl p-5 group cursor-default"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                    style={{ background: 'linear-gradient(135deg, #e0f2fe, #ede9fe)' }}
                  >
                    <item.icon size={16} style={{ color: '#0ea5e9' }} />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-sm mb-1.5">{item.title}</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Tech cloud */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <p className="font-mono-c text-slate-600 text-[10px] uppercase tracking-widest font-semibold mb-3">
                Technologies I work with
              </p>
              <div className="flex flex-wrap gap-2">
                {TECH.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.2, delay: 0.65 + i * 0.03 }}
                    className="tag hover:bg-sky-100 hover:border-sky-200 transition-colors cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
