"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Award, Landmark } from "lucide-react";

export type AvatarList = {
  image: string;
};

type HeroSectionProps = {
  avatarList: AvatarList[];
};

export default function HeroSection({ avatarList }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden min-h-[82vh] flex items-center justify-center">
      {/* Background Granite Texture Image with Natural Blue Palette */}
      <div className="absolute inset-0 z-0">
        <img
          src="/slabs  tiles and colours and rough blocks/Paradiso.JPG"
          alt="Natural Granite Texture Background"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.5] contrast-125 saturate-110"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&w=2000&q=80";
          }}
        />
        {/* Layered Multi-Tone Blue Overlays (Navy, Cobalt, Prussian, Slate) */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-blue-950/80 to-slate-950/95" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col max-w-5xl mx-auto gap-8 items-center text-center">
          
          {/* Subtle Architectural Text Tag (No Capsule, No Neon) */}
          <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-blue-300">
            Premier Granite Quarrying & Architectural Monument Crafting
          </p>

          {/* Headline & Description */}
          <div className="relative flex flex-col items-center gap-6">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] font-serif"
            >
              Mastering the Art of{" "}
              <span className="text-blue-400 font-serif italic">
                Timeless Granite
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeInOut" }}
              className="text-base sm:text-lg md:text-xl font-normal max-w-3xl text-slate-300 leading-relaxed"
            >
              From bespoke headstones, carved sculptures, and memorial mausoleums to world-class polished slabs. 
              Directly quarried, precision diamond-cut, and exported globally with enduring excellence.
            </motion.p>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeInOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full pt-4"
          >
            <Button
              asChild
              className="rounded-md h-12 px-7 bg-blue-700 hover:bg-blue-800 text-white font-medium shadow-md cursor-pointer text-base transition-colors"
            >
              <a href="/products" className="flex items-center gap-2">
                <span>Explore Stone Catalog</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Button>

            <Button
              variant="outline"
              asChild
              className="rounded-md h-12 px-7 border-slate-600 bg-slate-900/70 text-slate-200 hover:bg-slate-800 hover:text-white text-base transition-colors"
            >
              <a href="/factory">Factory & Machinery Tour</a>
            </Button>
          </motion.div>

          {/* Trust Highlights (Clean and Dignified) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeInOut" }}
            className="flex items-center flex-wrap justify-center gap-8 pt-4 text-slate-300 text-sm"
          >
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              <span className="font-medium">100% Quality Inspected</span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Award className="w-5 h-5 text-blue-400" />
              <span className="font-medium">ISO Certified Memorial Granite</span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Landmark className="w-5 h-5 text-blue-400" />
              <span className="font-medium">40+ Global Export Destinations</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
