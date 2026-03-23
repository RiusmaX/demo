"use client";

import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PRODUCTS = [
  {
    id: 1,
    title: "Mug 'It works on my machine'",
    desc: "Le classique indémodable.",
    price: "14,99 €",
    img: "/images/mug1.jpg",
    badge: "Populaire",
  },
  {
    id: 2,
    title: "Mug 'I am a <div>'",
    desc: "Pour ceux qui sont au centre.",
    price: "14,99 €",
    img: "/images/mug2.jpg",
    badge: "Nouveau",
    badgeBg: "bg-white text-black",
  },
  {
    id: 3,
    title: "Mug 'Git commit -m fixed'",
    desc: "Édition limitée 'Hotfix'.",
    price: "14,99 €",
    img: "/images/mug3.jpg",
  },
  {
    id: 4,
    title: "Mug 'CSS is Awesome'",
    desc: "Celui qui dépasse du cadre.",
    price: "14,99 €",
    img: "/images/mug4.jpg",
  },
];

export default function Bestsellers() {
  return (
    <section className="py-20 bg-[#181811] dark:bg-[#2a2a1d]/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Nos Bestsellers pour Devs</h2>
            <p className="text-slate-400">Le top du top pour vos réunions matinales.</p>
          </div>
          <Link href="#" className="text-[var(--primary)] font-bold flex items-center gap-1 hover:underline">
            Tout voir
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-square mb-4 rounded-xl overflow-hidden bg-[#2a2a1d]">
                <Image
                  src={product.img}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.badge && (
                  <div className={`absolute top-4 left-4 ${product.badgeBg || "bg-[var(--primary)] text-[#181811]"} px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider`}>
                    {product.badge}
                  </div>
                )}
              </div>
              <h3 className="font-bold text-lg mb-1">{product.title}</h3>
              <p className="text-slate-400 text-sm mb-3">{product.desc}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-[var(--primary)]">{product.price}</span>
                <button className="p-2 bg-[#393928] hover:bg-[var(--primary)] hover:text-[#181811] transition-colors rounded-lg cursor-pointer">
                  <ShoppingCart className="w-5 h-5 pointer-events-none" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



