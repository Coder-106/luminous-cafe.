const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from "react";
import { motion } from "framer-motion";

const HERO_IMG = "https://media.db.com/images/public/6a4f04dc450aae44e38ac2bf/70e66220d_generated_d866fc87.png";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden grain">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMG}
          alt=""
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian" />
        <div className="absolute inset-0 luminous-bg" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="font-body text-xs md:text-sm tracking-[0.4em] uppercase text-amber/80 mb-6"
        >
          Gokarneshwor · Bagmati Corridor
        </motion.p>

        <motion.h1
          className="font-heading font-light text-[18vw] md:text-[14rem] leading-[0.85] tracking-[-0.03em] text-platinum animate-glow-in"
        >
          LUMINOUS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="font-heading italic text-2xl md:text-3xl text-platinum/70 mt-8 tracking-wide"
        >
          A Culinary Sanctuary along the Bagmati Corridor
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="mt-12"
        >
          <a
            href="tel:+9779706222049"
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-105"
          >
            <span className="absolute inset-0 bg-amber/90 transition-all duration-500 group-hover:bg-amber" />
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 glow-border" />
            <span className="relative font-body text-sm font-medium tracking-[0.15em] uppercase text-obsidian">
              Reserve a Table
            </span>
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-platinum/40">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-amber/60 to-transparent" />
      </motion.div>
    </section>
  );
}