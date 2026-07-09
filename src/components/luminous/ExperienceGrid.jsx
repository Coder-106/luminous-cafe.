const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

const VIBE_IMG = "https://media.db.com/images/public/6a4f04dc450aae44e38ac2bf/2ebe87d05_generated_44d7d93e.png";

const SIGNATURE_SLIDES = [
  {
    img: "https://media.db.com/images/public/6a4f04dc450aae44e38ac2bf/0e446c20d_generated_ab96b5d0.png",
    title: "Seared Wagyu Strip",
    desc: "Aged wagyu, amber jus, charred shallot",
  },
  {
    img: "https://media.db.com/images/public/6a4f04dc450aae44e38ac2bf/3e05bad66_generated_211e8b54.png",
    title: "Miso Black Cod",
    desc: "Glazed cod, yuzu, micro herbs",
  },
  {
    img: "https://media.db.com/images/public/6a4f04dc450aae44e38ac2bf/9fa87b109_generated_776f4bb9.png",
    title: "Ember Old Fashioned",
    desc: "Smoked bourbon, amber bitters, oak ice",
  },
];

function SignatureSlider() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + SIGNATURE_SLIDES.length) % SIGNATURE_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SIGNATURE_SLIDES.length);

  const slide = SIGNATURE_SLIDES[index];

  return (
    <div className="relative h-full min-h-[320px] rounded-xl overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        <motion.h3
          key={`title-${index}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-heading text-2xl text-platinum"
        >
          {slide.title}
        </motion.h3>
        <motion.p
          key={`desc-${index}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="font-body text-sm text-platinum/50 mt-1"
        >
          {slide.desc}
        </motion.p>
      </div>

      {/* Controls */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={prev}
          className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-amber/20 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-platinum" />
        </button>
        <button
          onClick={next}
          className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-amber/20 transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-platinum" />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute top-4 right-4 flex gap-1.5 z-10">
        {SIGNATURE_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-amber" : "w-2 bg-platinum/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function ExperienceGrid() {
  return (
    <section id="experience" className="relative py-24 md:py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="font-body text-xs tracking-[0.4em] uppercase text-amber/60 mb-4">The Experience</p>
          <h2 className="font-heading font-light text-5xl md:text-7xl text-platinum tracking-[-0.02em] max-w-2xl">
            Where darkness becomes an invitation
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[320px]">
          {/* Card 1 — The Vibe (large) */}
          <Reveal delay={0.1} className="md:col-span-2 md:row-span-2">
            <div className="relative h-full min-h-[320px] rounded-xl overflow-hidden glass glass-hover group">
              <img
                src={VIBE_IMG}
                alt="Luminous interior at night"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <p className="font-body text-xs tracking-[0.3em] uppercase text-amber/70 mb-3">The Vibe</p>
                <h3 className="font-heading text-3xl md:text-4xl text-platinum max-w-md">
                  An evening sanctuary of warm light and quiet conversation
                </h3>
                <p className="font-body text-sm text-platinum/50 mt-3 max-w-sm leading-relaxed">
                  Floor-to-ceiling windows frame the Bagmati Corridor as amber light spills across polished stone.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 2 — Signature Dishes slider */}
          <Reveal delay={0.2}>
            <div className="relative h-full min-h-[320px] rounded-xl overflow-hidden glass glass-hover p-1">
              <SignatureSlider />
            </div>
          </Reveal>

          {/* Card 3 — Quick Actions */}
          <Reveal delay={0.3}>
            <div className="h-full min-h-[320px] rounded-xl glass glass-hover p-8 flex flex-col justify-between">
              <div>
                <p className="font-body text-xs tracking-[0.3em] uppercase text-amber/70 mb-3">Find Us</p>
                <h3 className="font-heading text-3xl text-platinum leading-tight">
                  Reserve your evening
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+9779706222049"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-lg bg-amber/90 hover:bg-amber text-obsidian font-body text-sm font-medium tracking-wide transition-all duration-300 hover:scale-[1.02]"
                >
                  <Phone className="w-4 h-4" />
                  Call to Book
                </a>
                <a
                  href="https://maps.google.com/?q=P99M%2BW4V+Bagmati+Corridor+Rd+Gokarneshwor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-lg border border-white/10 hover:border-amber/40 text-platinum font-body text-sm tracking-wide transition-all duration-300 hover:bg-white/5"
                >
                  <MapPin className="w-4 h-4 text-amber" />
                  Get Directions
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}