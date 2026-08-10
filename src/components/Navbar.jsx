import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/90 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <a
          href="#top"
          className={`font-display text-2xl tracking-[0.18em] uppercase transition-colors ${
            scrolled ? "text-ink" : "text-ivory"
          }`}
        >
          Atelier&nbsp;Lumière
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-body text-[13px] uppercase tracking-[0.2em] transition-colors hover:text-brass ${
                scrolled ? "text-ink" : "text-ivory"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className={`font-body text-[13px] uppercase tracking-[0.2em] border px-5 py-2.5 transition-colors ${
              scrolled
                ? "border-ink text-ink hover:bg-ink hover:text-ivory"
                : "border-ivory text-ivory hover:bg-ivory hover:text-ink"
            }`}
          >
            Inquire
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden flex flex-col gap-1.5 ${scrolled ? "text-ink" : "text-ivory"}`}
          aria-label="Toggle menu"
        >
          <span className={`block w-7 h-px bg-current transition-transform ${open ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`block w-7 h-px bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-7 h-px bg-current transition-transform ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ivory border-b border-line px-6 pb-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-body text-sm uppercase tracking-[0.2em] text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="font-body text-sm uppercase tracking-[0.2em] text-ink"
          >
            Inquire
          </a>
        </div>
      )}
    </header>
  );
}
