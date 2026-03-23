"use client";

export default function CTA() {
  return (
    <section className="pb-24 px-6 bg-[#181811]">
      <div className="w-full max-w-7xl mx-auto bg-[var(--primary)] rounded-xl p-12 lg:p-20 relative overflow-hidden flex flex-col items-center text-center shadow-2xl">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #000 1px, transparent 0)", backgroundSize: "24px 24px" }} />
        
        <h2 className="text-[#181811] text-4xl lg:text-6xl font-black mb-8 relative z-10 leading-tight">
          Prêt pour votre <br />prochaine pause café ?
        </h2>
        
        <p className="text-[#181811]/80 text-lg mb-10 max-w-xl font-medium relative z-10">
          Rejoignez plus de 50 000 développeurs satisfaits qui codent avec style.
        </p>
        
        <button className="px-10 py-5 bg-[#181811] text-white font-bold rounded-full hover:scale-105 transition-transform shadow-3xl relative z-10 cursor-pointer">
          Lancer le configurateur
        </button>
      </div>
    </section>
  );
}


