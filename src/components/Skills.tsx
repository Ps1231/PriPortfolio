import { Wrench } from "lucide-react";
import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            A research-engineering toolkit spanning machine learning, backend
            systems, data pipelines, and cloud infrastructure.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <article key={category.label} className="glass-card p-5 sm:p-6">
              <div className="mb-3 flex items-center gap-2">
                <Wrench size={16} className="text-neon-teal" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                  {category.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
