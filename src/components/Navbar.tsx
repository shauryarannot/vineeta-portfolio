import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      // Track active section
      for (const link of [...navLinks].reverse()) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActive(link.href);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-background/70 backdrop-blur-2xl border-b border-border/30 shadow-lg shadow-background/50" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="font-heading text-2xl font-bold tracking-wider text-foreground group">
          V<span className="text-primary inline-block group-hover:animate-pulse-glow transition-all duration-300">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative px-4 py-2 text-xs font-display tracking-[0.15em] uppercase transition-colors duration-500 ${
                active === l.href ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-primary transition-all duration-500 ${
                active === l.href ? "w-4" : "w-0"
              }`} />
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative w-8 h-8 flex items-center justify-center"
          aria-label="Menu"
        >
          <span className={`absolute block w-5 h-[1.5px] bg-foreground transition-all duration-500 ${menuOpen ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute block w-5 h-[1.5px] bg-foreground transition-all duration-500 ${menuOpen ? "opacity-0 scale-0" : ""}`} />
          <span className={`absolute block w-5 h-[1.5px] bg-foreground transition-all duration-500 ${menuOpen ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-background/95 backdrop-blur-2xl border-b border-border/30 px-6 pb-6 pt-2">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-display text-muted-foreground hover:text-primary transition-colors tracking-[0.15em] uppercase"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
