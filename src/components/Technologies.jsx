import { motion } from 'framer-motion';

const categories = [
  {
    name: "AI/ML & GenAI",
    span: true,
    items: ["OpenAI GPT", "LangChain", "LangGraph", "RAG", "Pinecone", "HuggingFace", "PyTorch", "Scikit-learn", "CNN", "Text Embeddings", "Transformer Models"],
  },
  {
    name: "Backend & Infrastructure",
    items: ["Python", "FastAPI", "Django", "Node.js", "REST APIs", "Docker", "GCP", "AWS", "Microservices"],
  },
  {
    name: "Data Engineering",
    items: ["SQL", "PostgreSQL", "Snowflake", "Apache Spark", "Pandas", "NumPy"],
  },
  {
    name: "Frontend",
    items: ["React", "Tailwind CSS", "Vite", "JavaScript"],
  },
  {
    name: "Tools & Practices",
    items: ["Git", "GitHub", "Jira", "VS Code", "Agile/Scrum", "CI/CD"],
  },
];

export default function Technologies() {
  return (
    <section id="technologies" className="py-24 px-6 bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-3xl font-heading font-bold text-gray-900 mb-12">
          Technologies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <div
              key={category.name}
              className={category.span ? "md:col-span-2" : ""}
            >
              <h3 className="font-heading font-semibold text-lg text-gray-900 mb-3">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="bg-white border border-gray-200 text-gray-700 text-sm font-medium px-3 py-1.5 rounded-lg"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
