import React, { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Menu", href: "#menu" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-4 bg-obsidian/70 backdrop-blur-xl border-b border-white/5" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="font-heading text-2xl tracking-[0.15em] text-platinum">
          LUMINOUS
        </a>
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-body tracking-wide text-platinum/60 hover:text-amber transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="tel:+9779706222049"
          className="text-sm font-body tracking-wide text-amber border border-amber/30 px-5 py-2 rounded-full hover:bg-amber hover:text-obsidian transition-all duration-300"
        >
          Reserve
        </a>
      </div>
    </header>
  );
}