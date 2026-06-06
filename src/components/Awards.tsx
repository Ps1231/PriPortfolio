import { Award, Cloud, Medal, Trophy, Users, Zap } from "lucide-react";
import { awards, leadership } from "@/data/portfolio";
import type { LucideIcon } from "lucide-react";

const awardIcons: LucideIcon[] = [Award, Medal, Trophy, Zap, Zap, Users];

export default function Awards() {
  return (
    <section className="py-20 lg:py-28 bg-midnight/30">
      <div className="section-container">
        <div className="mb-12">
          <h2 className="section-title">
            Awards & <span className="gradient-text">Leadership</span>
          </h2>
          <p className="section-subtitle">
            National qualifications, research recognition, hackathon participation,
            and community technical leadership.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((item, index) => {
            const Icon = awardIcons[index] ?? Award;
            return (
              <article
                key={item.title}
                className="glass-card group p-6 text-center sm:text-left"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neon-teal/20 to-neon-cyan/10 text-neon-teal sm:mx-0 mx-auto">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-neon-teal transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-neon-cyan">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-16">
          <h3 className="mb-6 text-lg font-semibold text-white">
            Leadership & Volunteering
          </h3>
          <div className="space-y-4">
            {leadership.map((item) => (
              <article
                key={item.organization}
                className="glass-card group flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neon-teal/10 text-neon-teal">
                  <Cloud size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="font-semibold text-white group-hover:text-neon-teal transition-colors">
                      {item.role}
                    </h4>
                    <span className="font-mono text-xs text-neon-cyan">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{item.organization}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
