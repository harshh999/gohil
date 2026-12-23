import { CONTACT_INFO, PERSONAL_INFO } from "@/data/portfolio";

export function ContactFooter() {
  return (
    <footer className="mt-16 pt-10 sm:mt-20 sm:pt-12">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-medium tracking-tight text-[#171717]">
            {CONTACT_INFO.heading}
          </h2>
          <p className="mt-1 text-sm text-[#777777]">
            {CONTACT_INFO.description}
          </p>
        </div>

        <nav aria-label="Contact links" className="flex flex-wrap items-center gap-5 sm:gap-6">
          {CONTACT_INFO.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-sm font-medium text-[#171717] underline decoration-[#EAEAEA] underline-offset-4 transition-colors duration-200 hover:decoration-[#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-12 flex flex-col gap-1 border-t border-[#EAEAEA] pt-6 text-xs text-[#777777] sm:flex-row sm:items-center sm:justify-between">
        <span>{PERSONAL_INFO.location}</span>
        <span>Harsh Gohil</span>
      </div>
    </footer>
  );
}
