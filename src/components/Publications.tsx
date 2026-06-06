"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink, FileText } from "lucide-react";
import {
  publications,
  publicationFilters,
  type PublicationCategory,
} from "@/data/portfolio";

export default function Publications() {
  const [activeFilter, setActiveFilter] = useState<PublicationCategory>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    activeFilter === "all"
      ? publications
      : publications.filter((p) => p.category === activeFilter);

  const toggleAbstract = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="publications" className="py-20 lg:py-28">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-title">
            Selected <span className="gradient-text">Publications</span>
          </h2>
          <p className="section-subtitle">
            Peer-reviewed research spanning tactical AI systems, IoT infrastructure,
            learning analytics, and advanced ML paradigms.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {publicationFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-neon-teal/15 text-neon-teal border border-neon-teal/30"
                  : "bg-slate-800/50 text-slate-400 border border-transparent hover:border-slate-600 hover:text-slate-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4">
          {filtered.map((pub) => {
            const isExpanded = expandedId === pub.id;
            return (
              <article
                key={pub.id}
                className="glass-card group overflow-hidden"
              >
                <div className="flex gap-4 p-5 sm:p-6">
                  <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-neon-teal sm:flex">
                    <FileText size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono text-neon-cyan">{pub.publisher}</span>
                      <span>·</span>
                      <span>{pub.year}</span>
                      <span className="tag capitalize">
                        {pub.category === "ai-ml"
                          ? "AI/ML"
                          : "IoT & Networks"}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold leading-snug text-white group-hover:text-neon-teal transition-colors sm:text-lg">
                      {pub.title}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleAbstract(pub.id)}
                        className="flex items-center gap-2 text-sm font-medium text-neon-teal hover:text-neon-cyan transition-colors"
                        aria-expanded={isExpanded}
                      >
                        View Abstract
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {pub.url && (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-neon-teal"
                        >
                          Read Paper
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isExpanded
                          ? "mt-4 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-4 text-sm leading-relaxed text-slate-400">
                          {pub.abstract}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-500 py-12">
            No publications in this category.
          </p>
        )}
      </div>
    </section>
  );
}
