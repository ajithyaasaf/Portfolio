const RESUME_URL =
  "https://drive.google.com/file/d/19yBbeOdj0x2NMz51ym_zQ35x84Zc9m3z/view?usp=drive_link";

const Navbar = () => {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="relative z-30 w-full">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        {/* Left — Monogram + Name */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-ink transition-opacity hover:opacity-85"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] font-display text-[10px] tracking-wider text-ink">
            AK
          </span>
          <span className="hidden xs:inline sm:inline">Ajith Kannan</span>
        </a>

        {/* Center — Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-normal tracking-wide text-ink-muted transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right — View Resume Pill */}
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/20 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-ink transition-colors duration-200 hover:border-white/40 hover:bg-white/10"
        >
          View Resume
        </a>
      </nav>

      {/* Mobile compact nav row */}
      <div className="flex md:hidden items-center justify-center gap-5 px-6 pb-3">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-xs font-normal text-ink-muted transition-colors hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
