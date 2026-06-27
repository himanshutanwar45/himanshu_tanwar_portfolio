import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiGithub, FiLinkedin, FiSend, FiCheck, FiAlertCircle, FiClock } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

const STATUS = { IDLE: 'idle', LOADING: 'loading', SUCCESS: 'success', ERROR: 'error' };

const inputCls =
  'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all hover:border-gray-300';

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const [form, setForm]   = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(STATUS.IDLE);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(STATUS.LOADING);
    await new Promise((r) => setTimeout(r, 1500));
    setStatus(STATUS.SUCCESS);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(STATUS.IDLE), 4000);
  };

  const socials = [
    { icon: FiMail,     label: personalInfo.email,   href: `mailto:${personalInfo.email}`, color: '#2563eb' },
    { icon: FiGithub,   label: 'GitHub Profile',     href: personalInfo.github,            color: '#111827' },
    { icon: FiLinkedin, label: 'LinkedIn Profile',   href: personalInfo.linkedin,          color: '#0a66c2' },
  ];

  return (
    <section id="contact" className="bg-white py-28">
      <div ref={ref} className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <span className="label mb-4 block">06. Contact</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 tracking-tight mt-3">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-lg text-base">
            Open to senior SQL/database developer roles — full-time, contract, or consulting.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">

          {/* Left — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div>
              <h3 className="font-display font-bold text-slate-900 text-xl mb-2">Get in touch</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Whether it's a full-time role, freelance project, or collaboration — I respond within 24 hours.
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-3">
              {socials.map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="card rounded-xl flex items-center gap-4 p-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}10`, border: `1.5px solid ${color}20` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <span className="text-gray-700 text-sm font-body group-hover:text-slate-900 transition-colors">{label}</span>
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="rounded-2xl p-5 border border-emerald-200" style={{ background: '#ecfdf5' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-display font-bold text-emerald-700 text-sm">Currently Available</span>
              </div>
              <div className="flex items-start gap-2 text-emerald-700 text-sm">
                <FiClock size={13} className="flex-shrink-0 mt-0.5" />
                <span>Typical response time under 24 hours.</span>
              </div>
            </div>
          </motion.div>

          {/* Right — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="card rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-xs font-mono-custom mb-1.5 uppercase tracking-wider font-semibold">Name</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange}
                    placeholder="Your name" required className={inputCls} />
                </div>
                <div>
                  <label className="block text-gray-600 text-xs font-mono-custom mb-1.5 uppercase tracking-wider font-semibold">Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="you@company.com" required className={inputCls} />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 text-xs font-mono-custom mb-1.5 uppercase tracking-wider font-semibold">Subject</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange}
                  placeholder="What's this about?" required className={inputCls} />
              </div>

              <div>
                <label className="block text-gray-600 text-xs font-mono-custom mb-1.5 uppercase tracking-wider font-semibold">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange}
                  rows={5} placeholder="Tell me about your project or opportunity…"
                  required className={`${inputCls} resize-none`} />
              </div>

              <motion.button
                type="submit"
                disabled={status === STATUS.LOADING || status === STATUS.SUCCESS}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-display font-bold text-sm transition-all duration-300 ${
                  status === STATUS.SUCCESS
                    ? 'bg-emerald-500 text-white'
                    : status === STATUS.ERROR
                    ? 'bg-red-50 border border-red-200 text-red-600'
                    : 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm'
                }`}
                whileHover={status === STATUS.IDLE ? { scale: 1.02, y: -1 } : {}}
                whileTap={status === STATUS.IDLE  ? { scale: 0.98 } : {}}
              >
                {status === STATUS.LOADING && (
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                )}
                {status === STATUS.SUCCESS && <FiCheck size={16} />}
                {status === STATUS.ERROR   && <FiAlertCircle size={16} />}
                {status === STATUS.IDLE    && <FiSend size={15} />}
                {status === STATUS.IDLE    && 'Send Message'}
                {status === STATUS.LOADING && 'Sending…'}
                {status === STATUS.SUCCESS && 'Message Sent!'}
                {status === STATUS.ERROR   && 'Something went wrong'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
