import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-indigo-950 bg-[#080C1A] py-10 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-base font-bold text-white">{PROFILE.name}</div>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.title} · {PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300"
        >
          <a href="#work" className="hover:text-amber-300">
            Projects
          </a>
          <a href="#capabilities" className="hover:text-amber-300">
            Capabilities
          </a>
          <a href="#experience" className="hover:text-amber-300">
            Experience
          </a>
          <a href="#contact" className="hover:text-amber-300">
            Contact
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-300"
          >
            LinkedIn
          </a>
        </nav>

        <div className="text-xs text-slate-400">
          © {new Date().getFullYear()} {PROFILE.name}
        </div>
      </div>
    </footer>
  );
}
