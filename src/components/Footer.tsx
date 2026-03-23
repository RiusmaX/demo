"use client";

import { Coffee, Share2, LinkIcon } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2a2a1d]/30 py-12 border-t border-[#393928] text-slate-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-1.5 bg-[var(--primary)] rounded-lg">
              <Coffee className="w-5 h-5 text-[#181811] font-bold" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">MugEpic</h2>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            La destination n°1 pour les mugs décalés qui rendent le bureau un peu plus fun.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white">Navigation</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="#" className="hover:text-[var(--primary)]">Boutique</Link></li>
            <li><Link href="#" className="hover:text-[var(--primary)]">Personnaliser</Link></li>
            <li><Link href="#" className="hover:text-[var(--primary)]">Bestsellers</Link></li>
            <li><Link href="#" className="hover:text-[var(--primary)]">Le Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white">Aide</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="#" className="hover:text-[var(--primary)]">Livraison</Link></li>
            <li><Link href="#" className="hover:text-[var(--primary)]">Retours</Link></li>
            <li><Link href="#" className="hover:text-[var(--primary)]">FAQ</Link></li>
            <li><Link href="#" className="hover:text-[var(--primary)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-white">Newsletter</h4>
          <div className="flex gap-2 mb-4">
            <input 
              className="bg-[#181811] border border-[#393928] rounded-full text-sm px-4 flex-1 focus:outline-none focus:border-[var(--primary)] text-white" 
              placeholder="Votre email" 
              type="email"
            />
            <button className="bg-[var(--primary)] text-[#181811] p-2 rounded-full cursor-pointer">
              <span className="material-symbols-outlined text-sm font-bold">send</span>
            </button>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="text-slate-400 hover:text-white"><Share2 className="w-4 h-4" /></Link>
            <Link href="#" className="text-slate-400 hover:text-white"><LinkIcon className="w-4 h-4" /></Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-[#393928] text-center text-xs text-slate-500">
        © 2024 MugEpic Inc. Fait avec ❤️ et beaucoup de caféine.
      </div>
    </footer>
  );
}



