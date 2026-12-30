import { skillCategories } from "../common/data.js";
import { SectionBackground } from "../common/SectionBackground";

export const Expertise = () => {
  return (
    <section
      className="relative isolate overflow-hidden px-6 py-24 md:px-12 md:py-32 lg:px-20"
      id="expertise"
    >
      <SectionBackground
        image="/images/27.jpg"
        opacity={38}
        overlay="bg-[#E9DCCB]/75"
      />

      {/* Section Metadata */}
      <div className="relative z-10 mb-16 flex items-center justify-between border-t-[3px] border-[#1A0505] pt-6 text-sm font-black tracking-[0.14em] text-[#1A0505] sm:text-base sm:tracking-[0.18em]">
        <span>TOOLS OF MY TRADE</span>
      </div>

      {/* Heading */}
      <div className="relative z-10 mb-20 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end">
        <h2 className="font-bilderberg text-5xl leading-[1.1] tracking-tight text-[#4A1414] sm:text-6xl md:text-7xl">
          My technical
          <br />
          <i className="font-normal text-[#681B28]">expertise.</i>
        </h2>

        <p className="max-w-sm text-sm font-bold leading-8 text-[#4A1414] sm:text-base md:justify-self-end">
          <span className="box-decoration-clone rounded-md bg-[#E9DCCB]/60 px-2 py-1">
            Technologies, frameworks, and tools I work with to build, deploy,
            and maintain modern applications.
          </span>
        </p>
      </div>

      {/* Skills Categories */}
      <div className="relative z-10 grid grid-cols-1 gap-x-16 md:grid-cols-2 lg:gap-x-24">
        {skillCategories.map((category) => (
          <div
            key={category.number}
            className="border-t border-[#4A1414]/50 py-7"
          >
            {/* Category Heading */}
            <div className="mb-6 flex items-center gap-5">
              <h3 className="font-serif text-2xl font-bold text-[#300909] sm:text-3xl">
                {category.title}
              </h3>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2.5 pl-9">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-[#4A1414]/60 bg-[#E9DCCB]/75 px-3 py-2 text-sm font-extrabold text-[#300909] transition-all duration-300 hover:border-[#681B28] hover:bg-[#681B28] hover:text-[#E9DCCB]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};