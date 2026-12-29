import { skillCategories } from "../common/data.js";
import { SectionBackground } from "../common/SectionBackground";

export const Expertise = () => {
  return (
    <section
      className="relative isolate overflow-hidden px-6 py-24 md:px-12 md:py-32 lg:px-20"
      id="expertise"
    >
      {/* Section Background */}
      <SectionBackground
        image="/images/27.jpg"
        opacity={38}
        overlay="bg-[#DED2B9]/85"
      />

      {/* Section Metadata */}
      <div className="relative z-10 mb-16 flex items-center justify-between border-t-2 border-[#010101]/70 pt-6 text-sm font-bold tracking-[0.18em] text-[#010101]">
        <span>EXPERTISE</span>
        <span>TOOLS OF MY TRADE</span>
      </div>

      {/* Heading */}
      <div className="relative z-10 mb-20 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end">
        <h2 className="font-bilderberg text-5xl leading-[1.1] tracking-tight text-[#080604] md:text-7xl">
          My technical
          <br />
          <i className="font-normal text-[#49301B]">expertise.</i>
        </h2>

        <p className="max-w-sm text-sm font-semibold leading-8 text-[#17120E] md:justify-self-end md:text-base">
          <span className="box-decoration-clone rounded-md bg-[#FFF8E9]/25 px-2 py-1">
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
            className="border-t border-[#493B2D]/60 py-7"
          >
            {/* Category Heading */}
            <div className="mb-6 flex items-center gap-5">
              <h3 className="font-serif text-2xl font-semibold text-[#080604] md:text-3xl">
                {category.title}
              </h3>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2.5 pl-9">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-[#493B2D]/60 bg-[#DED2B9]/75 px-3 py-2 text-xs font-bold text-[#17120E] transition-all duration-300 hover:border-[#895206] hover:bg-[#895206] hover:text-[#FFF8E9]"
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
