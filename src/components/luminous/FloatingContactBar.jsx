import React, { useState, useEffect } from "react";
import { Phone, Star } from "lucide-react";

export default function FloatingContactBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto max-w-2xl mb-4 px-4">
        <div className="glass rounded-full px-6 py-3 flex items-center justify-between gap-4 shadow-2xl">
          {/* Open now indicator */}
          <div className="flex items-center gap-2.5">
            <span className="relative flex">
              <span className="w-2 h-2 rounded-full bg-amber animate-pulse-dot" />
            </span>
            <span className="font-body text-xs tracking-[0.15em] uppercase text-platinum/70 hidden sm:inline">
              Open Now
            </span>
          </div>

          {/* 5.0 star badge */}
          <div className="flex items-center gap-1.5">
            <span className="font-heading text-lg text-platinum">5.0</span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber text-amber" />
              ))}
            </div>
          </div>

          {/* Call button */}
          <a
            href="tel:+9779706222049"
            className="flex items-center gap-2 bg-amber/90 hover:bg-amber text-obsidian px-5 py-2 rounded-full font-body text-sm font-medium tracking-wide transition-all duration-300 hover:scale-105"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">970-6222049</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </div>
  );
}