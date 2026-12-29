import { SectionBackground } from "../common/SectionBackground";

export const Introduction = () => {
  return (
    <section
      className="relative isolate overflow-hidden px-6 py-24 md:px-12 md:py-32 lg:px-20"
      id="about"
    >
      <SectionBackground
        image="/images/28.jpg"
        opacity={28}
        overlay="bg-[#E9DFC9]/75"
      />

      {/* Section Metadata */}
      <div className="relative z-10 mb-16 flex items-center justify-between border-t-2 border-[#493B2D]/50 pt-6 text-xs font-bold tracking-[0.18em] text-[#080604] md:text-sm">
        <span>ABOUT</span>
        <span>A LITTLE ABOUT ME</span>
      </div>

      {/* Main Grid */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-16 md:gap-20 lg:grid-cols-2 lg:gap-28">
        {/* Artwork */}
        <div className="relative mx-auto w-full max-w-[420px] rotate-[-2deg]">
          <img
            src="/images/content/8.jpg"
            alt="Vedank Singh - Software Developer"
            className="w-full rounded-[10px] object-contain shadow-[0_20px_50px_rgba(73,59,45,0.2)]"
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col items-start">
          <p className="mb-7 text-[15px] font-bold tracking-[0.25em] text-[#25211C]">
            THE PERSON BEHIND THE CODE
          </p>
          <h2 className="font-bilderberg text-4xl leading-[1.2] tracking-tight text-[#080604] sm:text-5xl md:text-6xl lg:text-[64px]">
            Logic in my
            <br />
            mind. <i className="font-normal text-[#713F1D]">Creativity</i>
            <br />
            in my work.
          </h2>
          <div className="mt-10 max-w-lg space-y-6 text-sm leading-8 text-[#080604] md:text-base">
            <p>
              <span className="box-decoration-clone rounded-md bg-[#FFF8E9]/34 px-2 py-1">
                I'm a software developer who enjoys building applications,
                solving challenging problems and learning how technology can
                create better experiences.
              </span>
            </p>

            <p>
              <span className="box-decoration-clone rounded-md bg-[#FFF8E9]/34 px-2 py-1">
                For me, development is more than writing code. It's about
                understanding a problem, exploring possibilities and bringing an
                idea to life.
              </span>
            </p>
          </div>
          {/* Signature */}
          <span className="mt-12 border-b-2 border-[#895206]/70 pb-2 font-serif text-4xl font-semibold italic tracking-wide text-[#000000] md:text-5xl">
            Vedank Singh.
          </span>
        </div>
      </div>
    </section>
  );
};
