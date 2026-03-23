"use client";

import { Pointer, Palette, Smile } from "lucide-react";

const STEPS = [
  {
    id: 1,
    icon: Pointer,
    title: "Choisissez",
    desc: "Sélectionnez le modèle de mug parmi notre catalogue de designs pré-conçus.",
  },
  {
    id: 2,
    icon: Palette,
    title: "Designez",
    desc: "Ajoutez votre texte, changez les couleurs ou uploadez votre propre logo.",
  },
  {
    id: 3,
    icon: Smile,
    title: "Savourez",
    desc: "On imprime en haute qualité et on vous livre en 48h chrono !",
  },
];

export default function Features() {
  return (
    <section className="py-24 overflow-hidden bg-[#181811]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">Comment ça marche ?</h2>
          <p className="text-slate-400">Trois étapes simples pour recevoir votre dose quotidienne d'humour.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Line decoration (desktop only) */}
          <div className="hidden md:block absolute top-1/4 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-[#393928] -z-10"></div>

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#393928] rounded-full flex items-center justify-center mb-6 relative group hover:scale-110 transition-transform cursor-pointer">
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[var(--primary)] text-[#181811] font-bold rounded-full flex items-center justify-center text-sm">
                    {step.id}
                  </div>
                  <Icon className="w-8 h-8 text-[var(--primary)]" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-slate-400 max-w-xs">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



