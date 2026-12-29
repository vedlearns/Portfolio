import { Navbar } from "./Navbar";
import { ArrowUpRight } from "lucide-react";

export const Header = () => {
  return (
    <header className="absolute top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-6 md:px-12 lg:px-20">
      {/* Brand */}
      <a
        className="font-serif text-2xl font-bold tracking-tight text-[#080604] transition-colors duration-300 hover:text-[#4a1414]"
        href="#home"
      >
        VEDANK<span className="text-[#895206]">.</span>
      </a>

      {/* Navigation */}
      <Navbar />

      {/* Contact CTA */}
      <a
        href="#contact"
        className="group flex items-center gap-2 border-b border-[#080604]/80 pb-1 text-md font-bold tracking-[0.18em] text-[#080604] transition-all duration-300 hover:border-[#895206] hover:text-[#2a0808]"
      >
        LET'S TALK
        <ArrowUpRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </a>
    </header>
  );
};