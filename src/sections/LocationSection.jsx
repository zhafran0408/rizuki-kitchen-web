import React from 'react';

export default function LocationSection() {
  const googleMapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15858.35362911023!2d106.7900728!3d-6.4468575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69e9276b08eab3%3A0xdc8f5b0b7a9ada77!2sRizuki%20Kitchen!5e0!3m2!1sid!2sid!4v1783488439020!5m2!1sid!2sid";
  const googleMapsAppUrl = "https://www.google.com/maps/search/?api=1&query=Rizuki+Kitchen+Komplek+Perumahan+Pegawai+Dept.+Pertanian+Atsiri+Permai,+Jl.+Temulawak+Raya+No.22,+Ragajaya,+Kecamatan+Bojonggede";
  const shopeeFoodUrl = "https://shopee.co.id/universal-link/now-food/shop/1563402?deep_and_deferred=1";
  const instagramUrl = "https://www.instagram.com/rizukikitchen/";

  return (
    <section id="lokasi" className="bg-neutral-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* INFO LOKASI & JAM OPERASIONAL */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              Visit Us At <span className="text-red-500">Atsiri Permai</span>
            </h2>
            <div className="w-12 h-1 bg-red-600"></div>
            <p className="text-neutral-300 font-medium text-base sm:text-lg leading-relaxed max-w-2xl">
              Perum Pertanian Atsiri Permai, Jl. Temulawak Raya No. 22, Ragajaya, Kecamatan Bojonggede, Kabupaten Bogor.
            </p>
            
            <div className="pt-4 grid sm:grid-cols-2 gap-6 border-t border-neutral-800">
              <div>
                <span className="text-xs font-black tracking-widest text-neutral-500 uppercase block">Hubungi Pemesanan</span>
                <span className="text-xl font-black text-red-500 block mt-1 tracking-wide">0812-8123-4005</span>
              </div>
              <div>
                <span className="text-xs font-black tracking-widest text-neutral-500 uppercase block">Jam Buka (Open)</span>
                <span className="text-base font-bold text-white block mt-1">11.00 - 18.00</span>
                <span className="text-xs text-red-500 font-bold uppercase mt-0.5 block">🔴 Senin Libur</span>
              </div>
            </div>

            {/* TOMBOL-TOMBOL DENGAN ICON SVG PREMIUM */}
            <div className="pt-4 flex items-center gap-4">
              
              {/* SVG 1: Google Maps (Pin Lokasi) */}
              <a 
                href={googleMapsAppUrl}
                target="_blank"
                rel="noreferrer"
                title="Petunjuk Rute Google Maps"
                className="w-12 h-12 flex items-center justify-center bg-red-600 hover:bg-red-700 text-white rounded-none shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_rgba(255,255,255,1)] transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </a>

              {/* SVG 2: ShopeeFood (Tas Belanja / Kantong Makanan) */}
              <a 
                href={shopeeFoodUrl}
                target="_blank"
                rel="noreferrer"
                title="Order via ShopeeFood"
                className="w-12 h-12 flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white rounded-none shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_rgba(255,255,255,1)] transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
              </a>

              {/* SVG 3: Instagram (Kamera Retro) */}
              <a 
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                title="Kunjungi Instagram"
                className="w-12 h-12 flex items-center justify-center bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 hover:opacity-90 text-white rounded-none shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_rgba(255,255,255,1)] transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" strokeWidth={3} />
                </svg>
              </a>

            </div>
          </div>

          {/* GOOGLE MAPS INTERAKTIF */}
          <div className="lg:col-span-6 order-1 lg:order-2 bg-neutral-800 border-2 border-neutral-700 p-2 shadow-2xl relative group">
            <div className="w-full aspect-video sm:aspect-[4/3] lg:aspect-square bg-neutral-950 overflow-hidden">
              <iframe
                title="Rizuki Kitchen Location"
                src={googleMapsEmbedUrl}
                className="w-full h-full border-0 grayscale-[15%] contrast-[105%] group-hover:grayscale-0 transition duration-500"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}