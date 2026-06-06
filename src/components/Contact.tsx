import {
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-midnight/30">
      <div className="section-container">
        <div className="glass-card mx-auto max-w-3xl p-8 sm:p-12 text-center">
          <span className="badge mb-6">
            Open for Research Collaborations & AI/ML Engineering Roles
          </span>

          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Impactful</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Whether you&apos;re exploring PhD collaborations, research internships, or
            elite AI/ML engineering roles — I&apos;d love to connect and discuss how we
            can push boundaries together.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <Mail size={16} />
              {profile.email}
            </a>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-neon-teal"
              >
                <Phone size={16} className="text-neon-teal" />
                {profile.phone}
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-neon-teal" />
                {profile.locations.join(" · ")}
              </span>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400 transition-all hover:border-neon-teal/40 hover:text-neon-teal"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400 transition-all hover:border-neon-teal/40 hover:text-neon-teal"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400 transition-all hover:border-neon-teal/40 hover:text-neon-teal"
              aria-label="Google Scholar"
            >
              <GraduationCap size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
