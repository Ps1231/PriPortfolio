import {
  ArrowDown,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
} from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-neon-teal/5 blur-3xl" />
        <div className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-neon-cyan/5 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #2dd4bf 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="section-container relative py-20 lg:py-28">
        <div>
          <p className="mb-4 animate-fade-in font-mono text-sm text-neon-teal">
            // AI/ML Researcher · ISRO Intern
          </p>

          <h1 className="animate-slide-up text-5xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-4 animate-slide-up text-lg text-slate-300 sm:text-xl lg:text-2xl [animation-delay:100ms]">
            {profile.tagline}
          </p>

          <p className="mt-3 animate-slide-up text-sm italic text-slate-500 sm:text-base [animation-delay:150ms]">
            {profile.researchInterests}
          </p>

          <div className="mt-6 flex flex-wrap gap-2 [animation-delay:200ms] animate-slide-up">
            {profile.badges.map((badge) => (
              <span key={badge} className="badge">
                {badge}
              </span>
            ))}
          </div>

<p className="mt-8 max-w-6xl text-base leading-relaxed text-slate-400 sm:text-lg">            {profile.bio}
          </p>

          <div className="mt-10 flex flex-wrap gap-3 [animation-delay:400ms] animate-slide-up">
            <a href="#publications" className="btn-primary">
              <GraduationCap size={16} />
              View Research
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <ExternalLink size={16} />
              Google Scholar
            </a>
            <a href={profile.links.resume} className="btn-secondary">
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </div>

        <a
          href="#education"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-neon-teal"
          aria-label="Scroll to education"
        >
          <ArrowDown size={24} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
