import { ArrowDown } from "lucide-react";
import { SectionBackground } from "../common/SectionBackground";

export const HeroSection = () => {
  return (
    <section
      className="relative isolate grid min-h-screen grid-cols-1 items-center gap-16 overflow-hidden px-6 pb-20 pt-32 md:px-12 lg:grid-cols-2 lg:px-20"
      id="home"
    >
      <SectionBackground
        image="/images/24.jpg"
        overlay="bg-[#E9DCCB]/75"
        opacity={10}
        priority
      />

      {/* Left Content */}
      <div className="relative z-10 flex flex-col items-start">
        <p className="mb-8 text-xs font-extrabold tracking-[0.2em] text-[#300909] sm:text-sm sm:tracking-[0.24em] md:text-base md:tracking-[0.3em]">
          BUILDING DIGITAL EXPERIENCES · INDIA
        </p>

        <h1 className="font-bilderberg text-6xl leading-[1.05] tracking-tight text-[#4A1414] [-webkit-text-stroke:0.4px_rgba(255,248,233,0.35)] sm:text-7xl md:text-8xl lg:text-[100px]">
          Creating
          <br />
          with <i className="font-normal text-[#681B28]">purpose.</i>
        </h1>

        <p className="mt-8 max-w-md text-sm font-medium leading-8 text-[#4A1414] md:text-base">
          <span className="box-decoration-clone rounded-md bg-[#E9DCCB]/50 px-2 py-1">
            Hi, I'm{" "}
            <span className="font-serif text-base font-extrabold md:text-2xl">
              Vedank Singh
            </span>{" "}
            a software developer exploring the intersection of technology,
            creativity and meaningful experiences.
          </span>
        </p>

        {/* Action Links */}
        <div className="mt-10 flex flex-col items-start gap-6">
          <a
            href="#work"
            className="group inline-flex items-center gap-4 border-b border-[#4A1414] pb-3 text-[18px] font-bold tracking-[0.2em] text-[#4A1414] transition-all duration-300 hover:border-[#681B28] hover:text-[#681B28]"
          >
            EXPLORE MY WORK
            <ArrowDown
              size={16}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>

          <a
            href="/VedsResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-[#4A1414] bg-[#4A1414] px-5 py-3 text-xs font-semibold tracking-wider text-[#E9DCCB] transition-colors hover:bg-[#681B28] hover:border-[#681B28]"
          >
            VIEW RESUME
          </a>
        </div>
      </div>

      {/* Right Artwork */}
      <div className="relative z-10 mx-auto w-full max-w-[520px] lg:ml-auto">
        <div className="relative rotate-[2deg] bg-[#4A1414] p-3 shadow-[0_25px_60px_rgba(74,20,20,0.3)] md:p-4">
          <div className="relative border-[3px] border-[#C6A18A] p-1.5">
            <div className="relative border border-[#681B28] p-1">
              <img
                src="/images/content/5.jpg"
                alt="Vedank Singh - Software Developer"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-center"
              />

              {/* Decorative Corners */}
              <span className="absolute -left-3 -top-4 font-serif text-4xl text-[#C6A18A]">
                ❧
              </span>

              <span className="absolute -right-3 -top-4 -scale-x-100 font-serif text-4xl text-[#C6A18A]">
                ❧
              </span>

              <span className="absolute -bottom-4 -left-3 -rotate-90 font-serif text-4xl text-[#C6A18A]">
                ❧
              </span>

              <span className="absolute -bottom-4 -right-3 rotate-90 font-serif text-4xl text-[#C6A18A]">
                ❧
              </span>
            </div>
          </div>

          {/* Caption */}
          <div className="flex justify-between px-1 pt-4 text-[8px] font-semibold tracking-[0.15em] text-[#E9DCCB] md:text-[9px]">
            <span></span>
            <span>SOFTWARE DEVELOPER</span>
          </div>
        </div>

        {/* Developer Label */}
        <div className="absolute -bottom-6 -left-3 rotate-[-4deg] border border-[#681B28]/70 bg-[#C6A18A] px-5 py-3 shadow-[0_10px_25px_rgba(74,20,20,0.2)] md:-left-10 md:px-7 md:py-4">
          <p className="mb-1 text-[8px] font-bold tracking-[0.2em] text-[#4A1414]">
            THE DEVELOPER
          </p>

          <p className="font-serif text-lg leading-tight text-[#4A1414] md:text-2xl">
            Building with
            <br />
            <i>purpose.</i>
          </p>
        </div>

        {/* Artwork Number */}
        <span className="absolute -right-2 -top-10 font-serif text-7xl text-[#681B28]/90 md:-right-10 md:-top-14 md:text-9xl">
          01
        </span>
      </div>
    </section>
  );
};
