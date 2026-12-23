import { ContactFooter } from "@/components/ContactFooter";
import { ProjectList } from "@/components/ProjectList";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[760px] flex-col justify-center px-6 py-16 sm:px-8 sm:py-24">
      <div className="animate-fade-in">
        <header>
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#777777] uppercase">
            {PERSONAL_INFO.smallLabel}
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#171717] sm:text-4xl">
            {PERSONAL_INFO.heading}
          </h1>

          <p className="mt-1.5 text-base font-medium tracking-tight text-[#171717] sm:text-lg">
            {PERSONAL_INFO.subheading}
          </p>

          <p className="mt-5 max-w-[580px] text-[15px] leading-relaxed text-[#777777] sm:text-base">
            {PERSONAL_INFO.description}
          </p>

          <p className="mt-5 text-xs font-medium tracking-wide text-[#171717]">
            {PERSONAL_INFO.highlight}
          </p>
        </header>

        <ProjectList projects={PROJECTS} />

        <ContactFooter />
      </div>
    </main>
  );
}
