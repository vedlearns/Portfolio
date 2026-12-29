export const Footer = () => {
  return (
    <footer className="bg-[#241A14] px-6 pb-8 pt-10 text-[#DED2B9] md:px-12 lg:px-20">
      <div className="flex flex-col gap-8 border-t border-[#DED2B9]/20 pt-8 md:flex-row md:items-center md:justify-between">
        {/* Brand */}
        <a className="flex flex-col font-serif tracking-tight" href="#home">
          <span className="text-2xl transition-colors duration-300 hover:text-[#8B2635]">
            VEDANK<span className="text-[#8B642E]">.</span>
          </span>

          <span className="mt-0.5 font-serif text-[14px] italic tracking-wide text-[#74634F]">
            Live beyond the ordinary.
          </span>
        </a>

        {/* Tagline */}
        <p className="font-['Bodoni_Moda'] text-xs font-medium tracking-wide text-[#DED2B9]/70 md:text-center">
          DESIGNED WITH INTENTION. BUILT WITH CODE.
        </p>

        {/* Social Links */}
        <div className="flex flex-wrap items-center gap-6 font-['Bodoni_Moda'] text-sm font-medium text-[#DED2B9]/80">
          <a
            href="https://github.com/vedlearns"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors duration-300 hover:text-[#C4A778]"
          >
            Github
          </a>

          <a
            href="https://www.linkedin.com/in/vedank-singh/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors duration-300 hover:text-[#C4A778]"
          >
            Linkedin
          </a>

          <a
            href="https://www.instagram.com/Vaarid__/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="transition-colors duration-300 hover:text-[#C4A778]"
          >
            Instagram
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 flex flex-col gap-4 border-t border-[#DED2B9]/10 pt-6 text-[10px] tracking-[0.18em] text-[#DED2B9]/50 sm:flex-row sm:justify-between">
        <span>DESIGNED & BUILT BY VED</span>

        <a
          href="#home"
          className="transition-colors duration-300 hover:text-[#8B2635]"
        >
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
};
