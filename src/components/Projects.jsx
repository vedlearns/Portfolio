import { ArrowUpRight } from "lucide-react";
import { clientProjects, personalProjects } from "../common/data.js";
import { SectionBackground } from "../common/SectionBackground";

export const Projects = () => {
  const renderProjects = (items, buttonLabel) =>
    items.map((project) => (
      <div
        className="group border-b border-[#300909]/60 py-6"
        key={project.number}
      >
        <div>
          <span className="text-sm font-black tracking-[0.14em] text-[#1A0505] sm:text-sm sm:tracking-[0.16em]">
            {project.type}
          </span>

          <h3 className="mt-2 break-words font-serif text-3xl font-bold leading-tight text-[#300909] transition-colors duration-300 hover:text-[#681B28] sm:text-3xl md:text-4xl">
            <a
              href={project.link}
              target={project.link.startsWith("http") ? "_blank" : undefined}
              rel={
                project.link.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              {project.name}
            </a>
          </h3>

          {project.role && (
            <p className="mt-2 break-words text-lg font-extrabold tracking-wide text-[#1A0505] sm:text-base">
              {project.role}
            </p>
          )}

          <p className="mt-3 text-sm font-bold leading-7 text-[#4A1414] sm:text-base sm:leading-8">
            <span className="box-decoration-clone rounded-md bg-[#E9DCCB]/60 px-2 py-1">
              {project.description}
            </span>
          </p>

          <a
            href={project.link}
            target={project.link.startsWith("http") ? "_blank" : undefined}
            rel={
              project.link.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            className="mt-4 inline-flex items-center gap-2 text-xs font-black tracking-[0.14em] text-[#1A0505] transition-colors duration-300 hover:text-[#681B28] sm:text-sm sm:tracking-[0.16em]"
          >
            {buttonLabel}
            <ArrowUpRight
              size={14}
              className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    ));

  return (
    <section
      className="relative isolate overflow-hidden px-5 py-20 sm:px-6 sm:py-24 md:px-12 md:py-32 lg:px-20"
      id="work"
    >
      <SectionBackground
        image="/images/11.jpg"
        opacity={45}
        overlay="bg-[#E9DCCB]/75"
      />

      {/* Section Metadata */}
      <div className="relative z-10 mb-14 flex items-center justify-between border-t-[3px] border-[#1A0505] pt-5 text-xs font-black tracking-[0.12em] text-[#1A0505] sm:mb-16 sm:pt-6 sm:text-sm sm:tracking-[0.14em] md:text-base md:tracking-[0.18em]">
        <span>A COLLECTION OF IDEAS</span>
      </div>

      {/* Main Heading */}
      <div className="relative z-10 mb-16 grid grid-cols-1 gap-6 sm:mb-20 md:grid-cols-2 md:items-end">
        <h2 className="break-words font-bilderberg text-5xl leading-[1.1] tracking-tight text-[#4A1414] sm:text-6xl md:text-7xl">
          Experience
          <br />
          <i className="font-normal text-[#681B28]">& Creations.</i>
        </h2>

        <p className="max-w-sm text-sm font-bold leading-7 text-[#4A1414] sm:text-base sm:leading-8 md:justify-self-end">
          <span className="box-decoration-clone rounded-md bg-[#E9DCCB]/60 px-2 py-1">
            A collection of professional experience and independent projects
            where ideas meet engineering.
          </span>
        </p>
      </div>

      {/* Projects Grid */}
      <div className="relative z-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-12 lg:gap-20">
        {/* Professional Experience */}
        <div className="min-w-0">
          <div className="mb-5 border-b border-[#300909]/70 pb-4">
            <span className="text-sm font-black tracking-[0.14em] text-[#1A0505] sm:text-sm sm:tracking-[0.16em]">
              CLIENT WORK
            </span>

            <h3 className="mt-2 break-words font-serif text-3xl font-bold leading-tight text-[#300909] transition-colors duration-300 hover:text-[#681B28] sm:text-4xl md:text-5xl">
              Professional <i>experience.</i>
            </h3>

            <span className="mt-2 block text-sm font-black tracking-[0.14em] text-[#1A0505] sm:text-sm sm:tracking-[0.16em]">
              HCLTECH
            </span>
          </div>

          {renderProjects(clientProjects, "VISIT WEBSITE")}
        </div>

        {/* Personal Projects */}
        <div className="min-w-0">
          <div className="mb-5 border-b border-[#300909]/70 pb-4">
            <span className="text-sm font-black tracking-[0.14em] text-[#1A0505] sm:text-sm sm:tracking-[0.16em]">
              INDEPENDENT WORK
            </span>

            <h3 className="mt-2 break-words font-serif text-3xl font-bold leading-tight text-[#300909] transition-colors duration-300 hover:text-[#681B28] sm:text-4xl md:text-5xl">
              Personal <i>projects.</i>
            </h3>

            <span className="mt-2 block text-sm font-black tracking-[0.14em] text-[#1A0505] sm:text-sm sm:tracking-[0.16em]">
              BUILT FROM SCRATCH
            </span>
          </div>

          {renderProjects(personalProjects, "VIEW PROJECT")}
        </div>
      </div>
    </section>
  );
};