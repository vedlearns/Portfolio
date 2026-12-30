export const Navbar = () => {
  const links = [
    { label: "ABOUT", href: "#about" },
    { label: "EXPERTISE", href: "#expertise" },
    { label: "SELECTED WORK", href: "#work" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="hidden items-center gap-8 lg:flex xl:gap-10">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="group relative py-2 font-['Bodoni_Moda'] text-base font-extrabold tracking-wide text-[#300909] transition-colors duration-300 hover:text-[#681B28]"
        >
          {link.label}
          <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#681B28] transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </nav>
  );
};