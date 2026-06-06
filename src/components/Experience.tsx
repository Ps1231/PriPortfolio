import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="research" className="py-20 lg:py-28 bg-midnight/30">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-title">
            Research & <span className="gradient-text">Work Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on industry and research experience spanning space science, backend
            engineering, and applied machine learning.
          </p>
        </div>

        <div className="space-y-6">
          {experience.map((exp, index) => (
            <article
              key={exp.id}
              className="glass-card group overflow-hidden p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-neon-teal/20 to-neon-cyan/10 text-neon-teal">
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-neon-teal transition-colors">
                      {exp.organization}
                    </h3>
                    <p className="text-sm text-neon-cyan">{exp.role}</p>
                    <p className="mt-1 flex items-center gap-1 font-mono text-xs text-slate-500">
                      <MapPin size={12} />
                      {exp.period}
                    </p>
                  </div>
                </div>

                {index === 0 && (
                  <span className="self-start rounded-full border border-neon-emerald/30 bg-neon-emerald/10 px-3 py-1 text-xs font-medium text-neon-emerald">
                    Current
                  </span>
                )}
              </div>

              <ul className="mt-6 space-y-3 border-t border-slate-700/50 pt-6">
                {exp.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-slate-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-teal" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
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
