import { Award, BookOpen } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-28">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-title">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Academic credentials with strong foundation in AI/ML research and development.
          </p>
        </div>

        <div className="relative grid gap-6">
          {education.map((item, index) => (
            <article
              key={item.degree}
              className="glass-card group p-6 sm:p-8"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon-teal/10 text-neon-teal">
                  {index === 0 ? <BookOpen size={20} /> : <Award size={20} />}
                </div>
                {item.cgpa && (
                  <span className="rounded-lg bg-slate-800 px-3 py-1 font-mono text-sm font-semibold text-neon-emerald">
                    CGPA {item.cgpa}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold text-white group-hover:text-neon-teal transition-colors">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{item.institution}</p>
              <p className="mt-3 font-mono text-xs text-neon-cyan">{item.period}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {item.highlight}
              </p>
            </article>
          ))}
        </div>

        {/* Timeline connector for desktop */}
        {education.length === 1 && null}
      </div>
    </section>
  );
}
