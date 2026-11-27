"use client";

import React from "react";
import { motion } from "motion/react";

export interface BrandList {
  image: string;
  name: string;
  lightimg: string;
}

export default function BrandSlider({ brandList }: { brandList: BrandList[] }) {
  return (
    <section className="relative overflow-hidden py-10 border-t border-b border-sky-400/20 bg-slate-950/40 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
          className="flex flex-col gap-6"
        >
          <div className="flex justify-center text-center items-center gap-4">
            <div className="hidden md:block h-[1px] w-36 bg-gradient-to-r from-transparent via-sky-400/40 to-sky-400" />
            <p className="text-xs md:text-sm font-medium tracking-wide uppercase text-sky-200">
              Trusted by 1000+ Memorial Architects, Builders & Stone Importers Worldwide
            </p>
            <div className="hidden md:block h-[1px] w-36 bg-gradient-to-l from-transparent via-sky-400/40 to-sky-400" />
          </div>

          {brandList && brandList.length > 0 && (
            <div className="relative w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
              <style>{`
                @keyframes marqueeScroll {
                  0% { transform: translateX(0%); }
                  100% { transform: translateX(-50%); }
                }
                .brand-marquee-track {
                  display: flex;
                  width: max-content;
                  animation: marqueeScroll 25s linear infinite;
                }
                .brand-marquee-track:hover {
                  animation-play-state: paused;
                }
              `}</style>
              <div className="brand-marquee-track flex items-center gap-12 py-2">
                {[...brandList, ...brandList, ...brandList].map((brand, index) => (
                  <div
                    key={`${brand.name}-${index}`}
                    className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-900/60 border border-sky-400/25 hover:border-sky-400 hover:shadow-lg hover:shadow-sky-500/20 transition-all duration-300 hover:scale-105 shrink-0"
                  >
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="w-28 h-7 object-contain opacity-80 hover:opacity-100 transition-opacity"
                      onError={(e) => {
                        // Fallback text if external svg fails
                        (e.currentTarget as HTMLElement).style.display = "none";
                      }}
                    />
                    <span className="text-sm font-semibold text-foreground/80 tracking-tight">
                      {brand.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
