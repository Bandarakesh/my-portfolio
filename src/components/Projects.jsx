import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "AI-Enhanced Clinical Decision Support System",
    description:
      "Real-time sepsis prediction processing 100+ patient vitals/sec via FastAPI. Built a RAG chatbot with LangChain trained on medical PDFs and ICU data using Pinecone vectors, improving answer accuracy by 35%. Engineered real-time SMS alerts with sub-2-second latency.",
    tech: ["FastAPI", "LangChain", "Pinecone", "OpenAI", "RAG"],
    link: "https://github.com/Bandarakesh/sepsis_prediction_system",
  },
  {
    title: "Internal Tools Platform",
    description:
      "Full-stack web application for internal team tooling. Features user authentication, role-based access control for specific tools per user role, and AI-powered agent integrations for workflow automation.",
    tech: ["React", "Node.js", "Auth", "RBAC", "AI Agents"],
    link: "#",
  },
  {
    title: "CampusConnect",
    description:
      "Scalable Django web app with JWT authentication supporting 100+ concurrent users. Reduced API response time by 30% via PostgreSQL indexing and query optimization. Built with Agile methodologies.",
    tech: ["Django", "PostgreSQL", "JWT", "REST API"],
    link: "https://github.com/Bandarakesh/django_blog",
  },
  {
    title: "Brain Tumor Detection",
    description:
      "CNN model for MRI scan classification achieving 92% recall on imbalanced datasets. Designed image preprocessing pipeline and tuned hyperparameters for low-latency deployment.",
    tech: ["PyTorch", "CNN", "Medical Imaging"],
    link: "#",
  },
  {
    title: "Node API Servers",
    description:
      "Custom Node.js servers built from scratch using core HTTP modules for real-time data retrieval and dynamic JSON API responses. Clean, modular design demonstrating deep server-side fundamentals.",
    tech: ["Node.js", "HTTP", "REST", "JSON"],
    link: "https://github.com/Bandarakesh/js_project",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-gray-900 mb-12">
          Projects
        </h2>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="bg-gray-50 border border-gray-200 rounded-xl p-6"
            >
              <h3 className="font-heading text-xl font-semibold text-gray-900 mb-2">
                {project.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-violet-50 text-violet-700 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-violet-600 hover:text-violet-700 font-medium transition-colors"
                >
                  View on GitHub
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
