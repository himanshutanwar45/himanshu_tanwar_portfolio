import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaDatabase, FaChartBar, FaPython } from 'react-icons/fa';
import { skills } from '../../data/portfolioData';

const ICON_MAP = { FaDatabase, FaChartBar, FaPython };

const CARD_STYLES = [
  { bg: 'bg-orange-50', iconBg: 'bg-orange-100', ring: 'ring-orange-200' },
  { bg: 'bg-sky-50',    iconBg: 'bg-sky-100',    ring: 'ring-sky-200'    },
  { bg: 'bg-emerald-50',iconBg: 'bg-emerald-100',ring: 'ring-emerald-200'},
];

function SkillBar({ name, level, delay, inView, cardIndex, itemIndex }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 + cardIndex * 0.1 + itemIndex * 0.06 }}
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-slate-600 text-xs font-medium">{name}</span>
        <span className="font-mono-c text-[10px] text-slate-600">{level}%</span>
      </div>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="bg-white py-24 lg:py-32">
      <div ref={ref} className="max-w-6xl mx-auto px-5">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="sec-label">02. Skills</span>
          <div className="section-divider mb-4" />
          <h2 className="font-display font-black text-slate-900 text-4xl md:text-5xl mt-4">
            Core <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-slate-600 text-sm mt-3 max-w-xl">
            9+ years of hands-on expertise across database development, ETL, and reporting — delivering measurable results.
          </p>
        </motion.div>

        {/* Skill cards — bubble spring entrance */}
        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((cat, ci) => {
            const Icon  = ICON_MAP[cat.icon];
            const style = CARD_STYLES[ci] || CARD_STYLES[0];
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, scale: 0.3, y: 60 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ type: 'spring', stiffness: 180, damping: 14, delay: ci * 0.15 }}
                className="card rounded-2xl p-6 flex flex-col gap-6"
              >
                {/* Card header */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.iconBg} ring-1 ${style.ring}`}
                  >
                    {Icon && <Icon size={18} style={{ color: cat.color }} />}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-sm leading-tight">{cat.category}</h3>
                    <p className="font-mono-c text-[10px] text-slate-600">{cat.items.length} skills</p>
                  </div>
                </div>

                {/* Skill bars */}
                <div className="flex flex-col gap-3.5">
                  {cat.items.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={0.15 * ci + 0.08 * si}
                      inView={inView}
                      cardIndex={ci}
                      itemIndex={si}
                    />
                  ))}
                </div>

                {/* Category pill */}
                <div className={`mt-auto pt-3 border-t border-gray-100 ${style.bg} -mx-6 -mb-6 px-6 py-3 rounded-b-2xl`}>
                  <p className="font-mono-c text-[10px] text-slate-600 uppercase tracking-widest">
                    Top skill: {cat.items[0]?.level}% — {cat.items[0]?.name}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
