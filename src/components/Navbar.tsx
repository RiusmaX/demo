"use client";

import Link from "next/link";
import { Coffee, ShoppingCart, Search, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-[#393928]/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo & Brand */}
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--primary)] rounded-lg">
              <Coffee className="w-5 h-5 text-[#181811] font-bold" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">MugEpic</h1>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="#" className="hover:text-[var(--primary)] transition-colors font-medium">Mugs</Link>
            <Link href="#" className="hover:text-[var(--primary)] transition-colors font-medium">Personnaliser</Link>
            <Link href="#" className="hover:text-[var(--primary)] transition-colors font-medium">Mon Compte</Link>
          </div>
        </div>

        {/* Search & Cart */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center bg-[#393928] rounded-full px-4 py-2 gap-2">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              className="bg-transparent border-none focus:outline-none focus:ring-0 text-sm w-48 placeholder:text-slate-500 text-white" 
              placeholder="Rechercher..." 
              type="text"
            />
          </div>
          
          <button className="relative p-2.5 bg-[#393928] rounded-full hover:bg-[#393928]/80 transition-all cursor-pointer">
            <ShoppingCart className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 bg-[var(--primary)] text-[#181811] text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full">
              3
            </span>
          </button>

          <button className="md:hidden p-2">
            <Menu className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </nav>
  );
}



