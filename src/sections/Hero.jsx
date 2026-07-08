import React from 'react';

export default function Hero() {
  return (
    <section className="bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="space-y-6 lg:col-span-7">
          <span className="inline-block bg-red-600 text-white font-black text-xs uppercase tracking-widest px-3 py-1">
            Now in Ragajaya!
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-900 uppercase leading-none">
            Rizuki Kitchen.<br />Your Favorite <span className="text-red-600">Street Food.</span>
          </h1>
          <p className="text-neutral-700 text-base sm:text-lg max-w-2xl font-medium leading-relaxed">
            Otentik. Terjangkau. Lezat. Rasakan pengalaman kuliner Jepang dan ragam snack pilihan terbaik langsung di Bojonggede. Harga jujur mulai dari Rp 4K!
          </p>
          <div className="pt-2">
            <a 
              href="#menu" 
              className="inline-block bg-neutral-950 hover:bg-neutral-800 text-white font-black text-sm uppercase tracking-wider px-8 py-4 rounded-none shadow-[6px_6px_0px_0px_#dc2626] transition-all"
            >
              View Menu
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 w-full aspect-square sm:aspect-video lg:aspect-square bg-white border-4 border-neutral-900 p-3 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]">
          <img 
            src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80" 
            alt="Premium Ramen" 
            className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition duration-500" 
          />
        </div>
      </div>
    </section>
  );
}