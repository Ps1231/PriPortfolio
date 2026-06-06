import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/60 py-8">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-slate-500">
          © {year} {profile.name}. All rights reserved.
        </p>
        <p className="text-xs text-slate-500">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
