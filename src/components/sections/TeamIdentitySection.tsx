"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Users, Trophy, MapPin } from "lucide-react";

import { ScrollLightBloom } from "@/components/effects/ScrollLightBloom";

export const TeamIdentitySection: React.FC = () => {
  const identityPillars = [
    {
      number: "01",
      title: "BROTHERHOOD",
      desc: "What started in 2009 grew into something much bigger than a team. Through the years, Blue Boys Abbettu has brought friends together, built strong bonds, and created a brotherhood that continues beyond the game.",
      icon: <Users className="w-5 h-5 text-electric" />,
    },
    {
      number: "02",
      title: "OUR ROOTS",
      desc: "Founded in Abbettu in 2009, Blue Boys carries the memories, friendships, and spirit of the people who have been part of this journey. The years have changed, but the bond has stayed the same.",
      icon: <MapPin className="w-5 h-5 text-electric" />,
    },
    {
      number: "03",
      title: "THE JOURNEY",
      desc: "From the early days to today, every match, celebration, win, and difficult moment has become part of our story. We keep moving forward together, carrying the Blue Boys name with pride.",
      icon: <Trophy className="w-5 h-5 text-electric" />,
    },
  ];

  return (
    <section id="story" className="relative w-full bg-[#030408]/35 backdrop-blur-[2px] py-28 sm:py-36 overflow-hidden">
      <ScrollLightBloom>
        <Container>

        {/* Section Headline */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-mono text-xs uppercase tracking-cinematic text-electric mb-4"
          >
            OUR ESSENCE & PURPOSE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white uppercase leading-tight"
          >
            MORE THAN A <span className="text-electric">TEAM</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-base sm:text-lg text-content-secondary leading-relaxed mt-6 max-w-2xl font-light"
          >
            Blue Boys Abbettu is not just a club or a community — it is a lifelong brotherhood.
            Formed in the heart of Abbettu, we represent passion, perseverance, and unity on and off the field.
          </motion.p>
        </div>

        {/* Identity Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {identityPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 * idx }}
              className="relative p-8 sm:p-10 rounded-restrained-xl bg-[#080D18]/70 border border-white/[0.07] hover:border-electric/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-sm font-bold text-electric/80">
                    {pillar.number}
                  </span>
                  <div className="p-2.5 rounded-restrained-md bg-blue-950/40 border border-electric/20 group-hover:border-electric/50 transition-colors">
                    {pillar.icon}
                  </div>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-wide uppercase mb-3">
                  {pillar.title}
                </h3>
                <p className="font-sans text-sm text-content-secondary leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Editorial Team Quote Showcase Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative rounded-restrained-xl p-10 sm:p-16 bg-gradient-to-r from-blue-950/30 via-[#080D18] to-blue-950/30 border border-white/10 text-center overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto">
            <blockquote className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight uppercase leading-snug">
              &ldquo;UNITED IN PURPOSE, DRIVEN BY PASSION. WE ARE BLUE BOYS ABBETTU.&rdquo;
            </blockquote>
            <span className="font-mono text-xs uppercase tracking-cinematic text-electric mt-6">
              24 MEMBERS STRONG • ABBETTU, KARNATAKA
            </span>
          </div>
        </motion.div>
      </Container>
      </ScrollLightBloom>
    </section>
  );
};
