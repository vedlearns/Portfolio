import { ArrowUpRight } from "lucide-react";
import { clientProjects, personalProjects } from "../common/data.js";
import { SectionBackground } from "../common/SectionBackground";

export const Projects = () => {
  const renderProjects = (items, buttonLabel) =>
    items.map((project) => (
      <div
        className="group border-b border-[#493B2D]/45 py-6"
        key={project.number}
      >
        <div>
          <span className="text-[10px] font-bold tracking-[0.16em] text-[#080604]">
            {project.type}
          </span>

          <h3 className="mt-2 font-serif text-2xl text-[#080604] transition-colors duration-300 hover:text-[#432900] md:text-3xl">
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
            <p className="mt-2 text-xs font-bold tracking-wide text-[#080604]">
              {project.role}
            </p>
          )}

          <p className="mt-3 text-sm font-medium leading-6 text-[#17120E]">
            <span className="box-decoration-clone rounded-sm bg-[#FFF8E9]/34 px-1 py-0.5">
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
            className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#080604] transition-colors duration-300 hover:text-[#432900]"
          >
            {buttonLabel}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    ));

  return (
    <section
      className="relative isolate overflow-hidden px-6 py-20 md:px-12 md:py-28 lg:px-20"
      id="work"
    >
      <SectionBackground
        image="/images/11.jpg"
        opacity={45}
        overlay="bg-[#E9DFC9]/85"
      />

      {/* Section Metadata */}
      <div className="relative z-10 mb-16 flex items-center justify-between border-t-2 border-[#010101]/70 pt-6 text-sm font-bold tracking-[0.18em] text-[#010101]">
        <span>EXPERIENCE</span>
        <span>A COLLECTION OF IDEAS</span>
      </div>

      {/* Main Heading */}
      <div className="relative z-10 mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end">
        <h2 className="font-bilderberg text-5xl leading-[1.1] tracking-tight text-[#010101] md:text-7xl">
          Experience
          <br />
          <i className="font-normal text-[#49301B]">& Creations.</i>
        </h2>

        <p className="max-w-sm text-sm font-semibold leading-7 text-[#17120E] md:justify-self-end md:text-base">
          <span className="box-decoration-clone rounded-sm bg-[#FFF8E9]/25 px-1 py-0.5">
            A collection of professional experience and independent projects
            where ideas meet engineering.
          </span>
        </p>
      </div>

      {/* Projects Grid */}
      <div className="relative z-10 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-12 lg:gap-20">
        {/* Professional Experience */}
        <div>
          <div className="mb-5 border-b border-[#010101]/50 pb-4">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#080604]">
              CLIENT WORK
            </span>

            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#080604] transition-colors duration-300 hover:text-[#432900] md:text-4xl">
              Professional <i>experience.</i>
            </h3>

            <span className="mt-2 block text-xs font-bold tracking-[0.18em] text-[#080604]">
              HCLTECH
            </span>
          </div>

          {renderProjects(clientProjects, "VISIT WEBSITE")}
        </div>

        {/* Personal Projects */}
        <div>
          <div className="mb-5 border-b border-[#010101]/50 pb-4">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#080604]">
              INDEPENDENT WORK
            </span>

            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#080604] transition-colors duration-300 hover:text-[#432900] md:text-4xl">
              Personal <i>projects.</i>
            </h3>

            <span className="mt-2 block text-xs font-bold tracking-[0.18em] text-[#080604]">
              BUILT FROM SCRATCH
            </span>
          </div>

          {renderProjects(personalProjects, "VIEW PROJECT")}
        </div>
      </div>
    </section>
  );
};