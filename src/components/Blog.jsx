import { motion } from 'framer-motion';

const posts = [
  {
    title: 'Building Multi-Agent Systems with LangGraph',
    date: 'Dec 2026',
    excerpt:
      'How I orchestrate autonomous agents that collaborate on complex tasks, from planning to execution.',
    tag: 'AI Engineering',
  },
  {
    title: 'Running LLMs Locally on macOS with Quantization',
    date: 'Nov 2026',
    excerpt:
      'A practical guide to model quantization and local inference optimization for Apple Silicon.',
    tag: 'Machine Learning',
  },
  {
    title: 'From Django to FastAPI: Lessons in API Design',
    date: 'Oct 2026',
    excerpt:
      "What I learned migrating production services and why async-first changed my approach.",
    tag: 'Backend',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-heading font-bold mb-4 text-gray-900">
          Writing
        </h2>
        <p className="text-gray-500 mb-12">
          Thoughts on AI engineering, building with agents, and what I'm
          learning.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-violet-300 transition-colors cursor-pointer"
            >
              <span className="text-violet-600 text-xs font-medium font-mono uppercase tracking-wide">
                {post.tag}
              </span>
              <h3 className="font-heading font-semibold text-lg text-gray-900 mt-2 mb-2">
                {post.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <time className="font-mono text-xs text-gray-400">
                {post.date}
              </time>
            </motion.article>
          ))}
        </div>

        <p className="text-sm text-gray-400 mt-8 text-center italic">
          More posts coming soon.
        </p>
      </div>
    </section>
  );
}
