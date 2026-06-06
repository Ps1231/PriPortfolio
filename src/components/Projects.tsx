import { Code2, ExternalLink, Terminal } from "lucide-react";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-midnight/30">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-title">
            Tech Stack & <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Production-grade engineering projects spanning AI benchmarking, synthetic
            data generation, NLP wellness systems, and full-stack platforms.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="glass-card group flex flex-col p-6 sm:p-8"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-neon-teal/10 text-neon-teal">
                <Code2 size={20} />
              </div>

              <h3 className="text-xl font-semibold text-white group-hover:text-neon-teal transition-colors">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-neon-cyan">{project.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-700/50 pt-5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-slate-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-teal" />
                    {highlight}
                  </li>
                ))}
              </ul>

              {project.metrics && (
                <p className="mt-5 rounded-lg border border-neon-emerald/20 bg-neon-emerald/5 px-3 py-2 font-mono text-xs text-neon-emerald">
                  {project.metrics}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              {project.links && (
                <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-700/50 pt-5">
                  {project.links.cli && (
                    <a
                      href={project.links.cli}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-neon-teal"
                    >
                      <Terminal size={14} />
                      CLI Source
                    </a>
                  )}
                  {project.links.web && (
                    <a
                      href={project.links.web}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-neon-teal"
                    >
                      <ExternalLink size={14} />
                      Web Source
                    </a>
                  )}
                  {project.links.source && (
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-neon-teal"
                    >
                      <ExternalLink size={14} />
                      Source Code
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
