"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-bold text-sm mb-6 border border-[var(--primary)]/20">
            Nouveautés 2024
          </span>
          <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight text-white">
            Créez votre <br />
            <span className="text-[var(--primary)] italic">mug épique</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-lg mb-10 leading-relaxed">
            Le café est meilleur avec une touche d'humour. Découvrez nos mugs premium pour développeurs et esprits créatifs. Personnalisables à l'infini.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-[var(--primary)] text-[#181811] font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer shadow-lg">
              <span>Personnaliser maintenant</span>
              <ArrowRight className="w-5 h-5 pointer-events-none" />
            </button>
            <button className="px-8 py-4 bg-[#393928] text-white font-bold rounded-full hover:bg-[#393928]/80 transition-all cursor-pointer">
              Voir la collection
            </button>
          </div>
        </motion.div>

        {/* Right Column: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-[var(--primary)]/20 blur-[120px] rounded-full"></div>
          <div className="relative aspect-square rounded-xl bg-gradient-to-br from-[#393928] to-[#181811] border border-[#393928] flex items-center justify-center overflow-hidden">
            <Image 
              src="/images/hero_mug.jpg" 
              alt="Modern 3D render of a glossy black coffee mug" 
              fill
              className="object-cover"
            />
            {/* Simulated floating elements */}
            <div className="absolute top-10 right-10 p-4 bg-[#181811]/80 backdrop-blur rounded-lg border border-[#393928] animate-bounce">
              <span className="text-[var(--primary)] font-bold">100% Céramique</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



