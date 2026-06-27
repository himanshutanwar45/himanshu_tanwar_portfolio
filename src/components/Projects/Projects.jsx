import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiSearch, FiX, FiStar, FiChevronRight } from 'react-icons/fi';
import { projects } from '../../data/portfolioData';

const ALL_CATS = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

const ProjectCard = React.forwardRef(function ProjectCard({ project, index, inView, onClick }, ref) {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotate: index % 2 === 0 ? -4 : 4, scale: 0.85 }}
      animate={inView ? { opacity: 1, y: 0, rotate: 0, scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 150, damping: 18, delay: index * 0.1 }}
      className="card rounded-2xl overflow-hidden group cursor-pointer"
      onClick={() => onClick(project)}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
        {project.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-amber-400/90 backdrop-blur-sm rounded-full">
            <FiStar size={10} className="text-amber-900" fill="currentColor" />
            <span className="font-mono-c text-[10px] font-bold text-amber-900">Featured</span>
          </div>
        )}
        <div className="absolute bottom-3 left-3">
          <span className="tag bg-white/20 border-white/30 text-white backdrop-blur-sm">{project.category}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-display font-bold text-slate-900 text-base mb-2 group-hover:text-sky-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
          {project.tags.length > 3 && (
            <span className="tag bg-gray-50 border-gray-200 text-gray-500">+{project.tags.length - 3}</span>
          )}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <span className="text-sky-500 text-xs font-mono-c font-semibold group-hover:text-sky-600 flex items-center gap-1">
            View Details <FiChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </span>
          {project.demo !== '#' && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-slate-600 hover:text-sky-500 transition-colors"
            >
              <FiExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
});

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 16 }}
        transition={{ duration: 0.22 }}
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 overflow-hidden bg-slate-100">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
          >
            <FiX size={16} />
          </button>
          <div className="absolute bottom-3 left-4">
            <span className="tag bg-white/20 border-white/30 text-white backdrop-blur-sm">{project.category}</span>
          </div>
        </div>
        <div className="p-6">
          <h2 className="font-display font-bold text-slate-900 text-xl mb-2">{project.title}</h2>
          <p className="text-slate-700 text-sm leading-relaxed mb-5">{project.description}</p>

          <div className="mb-4">
            <p className="font-mono-c text-[10px] text-slate-600 uppercase tracking-widest mb-2">Key Features</p>
            <ul className="flex flex-col gap-1.5">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-slate-600 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.07 });
  const [query,  setQuery]  = useState('');
  const [cat,    setCat]    = useState('All');
  const [modal,  setModal]  = useState(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return projects.filter((p) => {
      const matchCat = cat === 'All' || p.category === cat;
      const matchQ   = !q || p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [query, cat]);

  return (
    <section id="projects" className="bg-slate-50 py-24 lg:py-32">
      <div ref={ref} className="max-w-6xl mx-auto px-5">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="sec-label">03. Projects</span>
          <div className="section-divider mb-4" />
          <h2 className="font-display font-black text-slate-900 text-4xl md:text-5xl mt-4">
            Work that <span className="text-gradient">Delivers</span>
          </h2>
          <p className="text-slate-600 text-sm mt-3 max-w-xl">
            Real-world solutions — from automating file uploads to GST reporting suites — built for business impact.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
            <input
              type="text"
              placeholder="Search projects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-xl text-sm
                         text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2
                         focus:ring-sky-200 focus:border-sky-300 transition-all"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-600">
                <FiX size={13} />
              </button>
            )}
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {ALL_CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-c font-semibold transition-all ${
                  cat === c
                    ? 'text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-slate-700 hover:border-sky-200 hover:text-sky-600'
                }`}
                style={cat === c ? { background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' } : {}}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                inView={inView}
                onClick={setModal}
              />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-600 font-mono-c text-sm">No projects match your search.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modal && <ProjectModal project={modal} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </section>
  );
}
