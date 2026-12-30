export const Footer = () => {
  return (
    <footer className="bg-[#1A0505] px-6 pb-8 pt-10 text-[#E9DCCB] md:px-12 lg:px-20">
      <div className="flex flex-col gap-8 border-t border-[#E9DCCB]/20 pt-8 md:flex-row md:items-center md:justify-between">
        {/* Brand */}
        <a className="flex flex-col font-serif tracking-tight" href="#home">
          <span className="text-2xl font-bold text-[#E9DCCB] transition-colors duration-300 hover:text-[#C6A18A]">
            VEDANK<span className="text-[#A66A24]">.</span>
          </span>

          <span className="mt-0.5 font-serif text-sm italic tracking-wide text-[#C6A18A]">
            Live beyond the ordinary.
          </span>
        </a>

        {/* Tagline */}
        <p className="font-['Bodoni_Moda'] text-xs font-bold tracking-wide text-[#E9DCCB]/80 md:text-center">
          DESIGNED WITH INTENTION. BUILT WITH CODE.
        </p>

        {/* Social Links */}
        <div className="flex flex-wrap items-center gap-6 font-['Bodoni_Moda'] text-sm font-bold text-[#E9DCCB]/90">
          <a
            href="https://github.com/vedlearns"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors duration-300 hover:text-[#A66A24]"
          >
            Github
          </a>

          <a
            href="https://www.linkedin.com/in/vedank-singh/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors duration-300 hover:text-[#C6A18A]"
          >
            Linkedin
          </a>

          <a
            href="https://www.instagram.com/Vaarid__/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="transition-colors duration-300 hover:text-[#A66A24]"
          >
            Instagram
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 flex flex-col gap-4 border-t border-[#E9DCCB]/15 pt-6 text-[10px] font-bold tracking-[0.18em] text-[#C6A18A]/70 sm:flex-row sm:justify-between">
        <span>DESIGNED & BUILT BY VED</span>

        <a
          href="#home"
          className="transition-colors duration-300 hover:text-[#A66A24]"
        >
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
};