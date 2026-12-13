import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const links = [
    { href: 'https://github.com/Bandarakesh', icon: Github, label: 'GitHub' },
    { href: 'https://linkedin.com/in/Bandarakesh875', icon: Linkedin, label: 'LinkedIn' },
    { href: 'mailto:Bandarakesh875@gmail.com', icon: Mail, label: 'Email' },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center bg-gray-50 py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-5xl mx-auto w-full"
      >
        <p className="font-mono text-sm text-violet-600 mb-4">Hi, I'm</p>
        <h1 className="font-heading font-bold text-4xl md:text-6xl text-gray-900 leading-tight">
          Rakesh Banda
        </h1>
        <h2 className="font-heading font-semibold text-xl md:text-2xl text-violet-600 mt-3">
          AI Engineer
        </h2>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl leading-relaxed">
          I build multi-agent systems, production ML pipelines, and full-stack
          applications. Currently focused on agentic AI — orchestrating autonomous
          agents that ship real work, from LangGraph workflows to local model
          inference.
        </p>
        <div className="flex gap-3 mt-8">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-700 text-sm font-medium hover:border-violet-300 hover:text-violet-600 transition-colors"
            >
              <Icon className="w-4 h-4" />
              {label}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
