import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Download } from 'lucide-react';

const contactLinks = [
  {
    icon: Mail,
    label: 'Bandarakesh875@gmail.com',
    href: 'mailto:Bandarakesh875@gmail.com',
    external: false,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/Bandarakesh875',
    external: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/Bandarakesh',
    external: true,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
          Get in touch
        </h2>
        <p className="text-lg text-gray-500 mb-10">
          Open to full-time roles, freelance projects, and interesting collaborations.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 mb-8">
          {contactLinks.map(({ icon: Icon, label, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="inline-flex items-center gap-3 text-gray-700 hover:text-violet-600 transition-colors"
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="mt-8">
          <a
            href="/resume.pdf"
            download
            className="bg-violet-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-violet-700 transition-colors inline-flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>
        </div>

        <p className="text-sm text-gray-400 mt-16 pt-8 border-t border-gray-200">
          Built with React, Tailwind, and a lot of agents.
        </p>
      </motion.div>
    </section>
  );
};

export default Contact;
