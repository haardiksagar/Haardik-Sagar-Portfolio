import React from "react";

type Project = {
  name: string;
  role: string;
  detail: string;
  tagline?: string;
  image?: string;
  github?: string;
  link?: string;
  techStack?: string;
  active?: boolean;
};

function normalizeUrl(url?: string): string | undefined {
  if (!url) return undefined;
  return url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="border-t border-b border-line divide-y divide-line">
      {projects.map((project, index) => {
        const href = normalizeUrl(project.github || project.link);
        const indexLabel = String(index + 1).padStart(2, "0");
        const subtitle = project.tagline || project.detail;
        const formattedStack = project.techStack
          ? project.techStack
              .split("|")
              .map((item) => item.trim())
              .filter(Boolean)
              .join(" · ")
          : null;
        const isActive = project.active ?? true;

        const rowContent = (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 py-7 sm:py-8">
            {/* Left: Index + Title + Italic Tagline */}
            <div className="flex items-baseline gap-5 sm:gap-7 min-w-0">
              <span className="font-mono text-[11px] text-muted2 tabular-nums shrink-0">
                {indexLabel}
              </span>

              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <h3 className="font-body text-2xl sm:text-[28px] font-normal tracking-tight text-paper group-hover:text-gold transition-colors duration-200 truncate">
                    {project.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-muted group-hover:text-gold group-hover:translate-x-1 transition-all duration-200 text-lg leading-none shrink-0"
                  >
                    →
                  </span>
                </div>

                {subtitle && (
                  <p className="font-display italic text-[13px] sm:text-sm text-muted mt-1 leading-snug">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Status Dot + Tech Stack */}
            {formattedStack && (
              <div className="flex items-center gap-2.5 pl-9 sm:pl-0 shrink-0">
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isActive ? "bg-gold" : "border border-muted2"
                  }`}
                />
                <span className="font-mono text-[11px] text-muted tracking-wide">
                  {formattedStack}
                </span>
              </div>
            )}
          </div>
        );

        if (href) {
          return (
            <a
              key={project.name}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group block outline-none focus-visible:ring-1 focus-visible:ring-gold"
            >
              {rowContent}
            </a>
          );
        }

        return (
          <div key={project.name} className="group">
            {rowContent}
          </div>
        );
      })}
    </div>
  );
}
