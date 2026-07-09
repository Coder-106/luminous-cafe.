import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

const MENU = {
  Appetizers: [
    { name: "Burrata Cloud", desc: "Heirloom tomato, basil oil, aged balsamic", price: "Rs. 480" },
    { name: "Seared Scallops", desc: "Cauliflower purée, brown butter, capers", price: "Rs. 690" },
    { name: "Truffle Arancini", desc: "Wild mushroom risotto, parmesan, truffle aioli", price: "Rs. 420" },
    { name: "Tuna Tartare", desc: "Avocado, sesame, yuzu kosho, crisp nori", price: "Rs. 650" },
  ],
  Mains: [
    { name: "Seared Wagyu Strip", desc: "Amber jus, charred shallot, bone marrow", price: "Rs. 1,890" },
    { name: "Miso Black Cod", desc: "Glazed cod, yuzu, micro herbs, dashi", price: "Rs. 1,150" },
    { name: "Duck à l'Orange", desc: "Confit leg, blood orange, fennel, jus", price: "Rs. 1,290" },
    { name: "Wild Mushroom Risotto", desc: "Arborio, porcini, aged parmesan, truffle", price: "Rs. 780" },
  ],
  Drinks: [
    { name: "Ember Old Fashioned", desc: "Smoked bourbon, amber bitters, oak ice", price: "Rs. 550" },
    { name: "Smoked Negroni", desc: "Gin, campari, sweet vermouth, mesquite", price: "Rs. 520" },
    { name: "Saffron Sour", desc: "Saffron-infused gin, lemon, egg white", price: "Rs. 480" },
    { name: "Midnight Spritz", desc: "Activated charcoal, prosecco, elderflower", price: "Rs. 450" },
  ],
  Desserts: [
    { name: "Dark Chocolate Sphere", desc: "Gold leaf, raspberry coulis, vanilla cream", price: "Rs. 390" },
    { name: "Crème Brûlée", desc: "Tahitian vanilla, caramelized sugar", price: "Rs. 320" },
    { name: "Saffron Pistachio Cake", desc: "Rose cream, crushed pistachio, honey", price: "Rs. 360" },
    { name: "Vanilla Bean Crémeux", desc: " passionfruit, shortbread, mint", price: "Rs. 340" },
  ],
};

const CATEGORIES = Object.keys(MENU);

export default function MenuSection() {
  const [active, setActive] = useState("Appetizers");

  return (
    <section id="menu" className="relative py-24 md:py-40 px-6 luminous-bg">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="font-body text-xs tracking-[0.4em] uppercase text-amber/60 mb-4">The Menu</p>
          <h2 className="font-heading font-light text-5xl md:text-7xl text-platinum tracking-[-0.02em]">
            A gallery of flavour
          </h2>
        </Reveal>

        {/* Category Tabs */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap gap-2 border-b border-white/5 pb-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative px-6 py-3 font-body text-sm tracking-wide transition-colors duration-300 ${
                  active === cat ? "text-amber" : "text-platinum/40 hover:text-platinum/70"
                }`}
              >
                {cat}
                {active === cat && (
                  <motion.div
                    layoutId="menu-tab"
                    className="absolute -bottom-[25px] left-0 right-0 h-px bg-amber"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Menu Items */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-2"
            >
              {MENU[active].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative py-6 border-b border-white/5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-heading text-2xl text-platinum group-hover:text-amber transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="font-body text-sm text-platinum/40 group-hover:opacity-0 transition-opacity duration-200">
                      · · · · · · ·
                    </span>
                    <span className="absolute right-0 font-heading text-2xl text-amber opacity-0 group-hover:opacity-100 transition-all duration-300">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-body text-sm text-platinum/40 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}