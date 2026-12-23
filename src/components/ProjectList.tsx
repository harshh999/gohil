import { ProjectItem } from "@/data/portfolio";

interface ProjectListProps {
  projects: ProjectItem[];
}

function ExternalArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 text-[#777777] transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171717]"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectList({ projects }: ProjectListProps) {
  return (
    <section aria-labelledby="selected-work-heading" className="mt-16 sm:mt-20">
      <div className="mb-6 sm:mb-8">
        <h2
          id="selected-work-heading"
          className="text-base font-medium tracking-tight text-[#171717]"
        >
          Selected Websites
        </h2>
        <p className="mt-1 text-sm text-[#777777]">
          A collection of digital experiences I&apos;ve designed and developed.
        </p>
      </div>

      <ul className="border-t border-[#EAEAEA]">
        {projects.map((project, index) => {
          const number = String(index + 1).padStart(2, "0");

          return (
            <li key={project.url} className="border-b border-[#EAEAEA]">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} — ${project.category} (opens in a new tab)`}
                className="group -mx-3 flex items-center justify-between gap-4 rounded-sm px-3 py-4 transition-colors duration-200 ease-out hover:bg-[#F2F2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] sm:-mx-4 sm:px-4 sm:py-4.5"
              >
                <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                  <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-[#777777]">
                    {number}
                  </span>
                  <span className="truncate text-[15px] font-medium tracking-tight text-[#171717] transition-transform duration-200 ease-out group-hover:translate-x-1.5 sm:text-base">
                    {project.name}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                  <span className="text-xs text-[#777777] transition-colors duration-200 group-hover:text-[#171717] sm:text-sm">
                    {project.category}
                  </span>
                  <ExternalArrowIcon />
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
