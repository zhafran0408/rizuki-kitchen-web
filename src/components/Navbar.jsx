import React, { useState } from 'react';
import logoRizuki from '../assets/rizuki.png'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* NAVBAR ATAS (Desktop Tetap Aktif, HP Cuma Logo & Tombol IG) */}
      <nav className="bg-neutral-900 border-b border-neutral-800 sticky top-0 z-50 w-full backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* LOGO */}
            <div 
              onClick={(e) => handleNavClick(e, 'top')} 
              className="flex-shrink-0 flex items-center gap-3 cursor-pointer group"
            >
              <img 
                src={logoRizuki} 
                alt="Rizuki Kitchen Logo" 
                className="h-12 w-12 sm:h-16 sm:w-16 object-contain rounded-full border border-neutral-700 shadow-md transform group-hover:scale-105 transition duration-300"
              />
              <span className="font-black text-lg sm:text-xl uppercase tracking-wider text-white">
                Rizuki <span className="text-red-500">Kitchen</span>
              </span>
            </div>

            {/* MENU DESKTOP (Tersembunyi di HP) */}
            <div className="hidden md:flex items-center space-x-8 font-bold text-sm uppercase tracking-widest">
              <a href="#hero" onClick={(e) => handleNavClick(e, 'top')} className="text-neutral-300 hover:text-red-500 transition-colors">Home</a>
              <a href="#menu" onClick={(e) => handleNavClick(e, 'menu')} className="text-neutral-300 hover:text-red-500 transition-colors">Menu</a>
              <a href="#lokasi" onClick={(e) => handleNavClick(e, 'lokasi')} className="text-neutral-300 hover:text-red-500 transition-colors">Lokasi</a>
              <a 
                href="https://www.instagram.com/rizukikitchen/" 
                target="_blank" 
                rel="noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 font-black transition-all shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]"
              >
                Instagram
              </a>
            </div>

            {/* TOMBOL INSTAGRAM KHUSUS HP (Biar Pojok Kanan Gak Kosong) */}
            <div className="md:hidden">
              <a 
                href="https://www.instagram.com/rizukikitchen/" 
                target="_blank" 
                rel="noreferrer"
                className="bg-red-600 text-white p-2.5 text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] block"
              >
                IG
              </a>
            </div>

          </div>
        </div>
      </nav>

      {/* FIXED BOTTOM NAVIGATION (Hanya Muncul di HP / Layar Dibawah md:) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur-md border-t border-neutral-800 px-6 py-2 shadow-2xl">
        <div className="flex justify-around items-center">
          
          {/* Tombol Home */}
          <button 
            onClick={(e) => handleNavClick(e, 'top')}
            className="flex flex-col items-center gap-1 text-neutral-400 hover:text-red-500 active:text-red-500 transition-colors py-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
          </button>

          {/* Tombol Menu */}
          <button 
            onClick={(e) => handleNavClick(e, 'menu')}
            className="flex flex-col items-center gap-1 text-neutral-400 hover:text-red-500 active:text-red-500 transition-colors py-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-wider">Menu</span>
          </button>

          {/* Tombol Lokasi */}
          <button 
            onClick={(e) => handleNavClick(e, 'lokasi')}
            className="flex flex-col items-center gap-1 text-neutral-400 hover:text-red-500 active:text-red-500 transition-colors py-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-wider">Lokasi</span>
          </button>

        </div>
      </div>
    </>
  );
}