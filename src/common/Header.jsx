import { Navbar } from "./Navbar";
import { ArrowUpRight } from "lucide-react";

export const Header = () => {
  return (
    <header className="absolute top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-6 md:px-12 lg:px-20">
      {/* Brand */}
      <a
        className="font-serif text-3xl font-black tracking-[0.08em] text-[#300909] transition-colors duration-300 hover:text-[#681B28]"
        href="#home"
      >
        VEDANK<span className="text-[#681B28]">.</span>
      </a>
      {/* Navigation */}
      <Navbar />

      {/* Contact CTA */}
      <a
        href="#contact"
        className="group flex items-center gap-2 border-b-2 border-[#300909]/80 pb-1 text-base font-extrabold tracking-[0.16em] text-[#300909] transition-all duration-300 hover:border-[#681B28] hover:text-[#681B28] md:text-lg"
      >
        LET'S TALK
        <ArrowUpRight
          size={17}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </a>
    </header>
  );
};
