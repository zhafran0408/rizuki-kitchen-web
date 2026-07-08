import React from 'react';

export default function MenuSection() {
  const menuUtama = [
    { name: "Ramen Goreng Spicy", price: "7K", isSpicy: true, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&auto=format&fit=crop&q=60" },
    { name: "Sushi Chicken Roll", price: "10K", isSpicy: false, img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60" },
    { name: "Ramen Kuah Putih", price: "7K", isSpicy: false, img: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=500&auto=format&fit=crop&q=60" },
    { name: "Omu Rice", price: "10K", isSpicy: false, img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=60" }
  ];

  const menuSnack = [
    { name: "Fish Dimsum (Goreng/Kukus)", price: "5K", level: true, img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=60" },
    { name: "Chicken Dimsum (Goreng/Kukus)", price: "10K", level: true, img: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500&auto=format&fit=crop&q=60" },
    { name: "Komaboko (Otak-otak)", price: "5K", level: true, img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=60" },
    { name: "Tofu Fried Fish", price: "5K", level: true, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60" }
  ];

  const minuman = [
    { name: "Black Coffee", price: "4K" }, { name: "Milk Coffee", price: "5K" },
    { name: "Cappucino", price: "6K" }, { name: "Lemon Tea", price: "5K" },
    { name: "Orange Drink", price: "5K" }, { name: "Chocolate", price: "5K" },
    { name: "Teh Manis", price: "4K" }, { name: "Susu Jahe", price: "5K" }
  ];

  const menuLain = [
    { name: "Nasi Putih", price: "4K" }, { name: "Nasi Nori", price: "5K" },
    { name: "Kentang Goreng", price: "7K" }, { name: "Pisang Goreng", price: "5K" },
    { name: "Tape Goreng", price: "5K" }
  ];

  return (
    <section id="menu" className="bg-white py-20 text-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-20">
          <h2 className="text-4xl font-black uppercase tracking-tight text-neutral-900">Our Menu</h2>
          <div className="w-16 h-1.5 bg-red-600 mx-auto mt-4"></div>
        </div>

        {/* 1. MENU UTAMA */}
        <div className="mb-20">
          <h3 className="text-xl font-black uppercase tracking-wider border-b-4 border-neutral-900 pb-2 mb-8 inline-block">
            Menu Utama
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuUtama.map((item, idx) => (
              <div key={idx} className="bg-white border-2 border-neutral-900 rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between group">
                <div className="aspect-square bg-neutral-100 overflow-hidden border-b-2 border-neutral-900 relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  {item.isSpicy && <span className="absolute top-3 right-3 bg-red-600 text-white font-black text-[10px] uppercase px-2 py-0.5">Spicy 🔥</span>}
                </div>
                <div className="p-5 bg-white">
                  <h4 className="font-black text-base text-neutral-900 uppercase tracking-tight mb-4">{item.name}</h4>
                  <div className="flex justify-between items-end border-t border-neutral-200 pt-3">
                    <span className="text-xs font-bold text-neutral-400 uppercase">Price</span>
                    <span className="font-black text-xl text-red-600">{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. MENU SNACK */}
        <div className="mb-20">
          <h3 className="text-xl font-black uppercase tracking-wider border-b-4 border-neutral-900 pb-2 mb-8 inline-block">
            Menu Snack
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuSnack.map((item, idx) => (
              <div key={idx} className="bg-white border-2 border-neutral-900 rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between group">
                <div className="aspect-square bg-neutral-100 overflow-hidden border-b-2 border-neutral-900 relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  {item.level && <span className="absolute top-3 right-3 bg-neutral-900 text-white font-black text-[10px] uppercase px-2 py-0.5">Spice Level 🌶️🌶️</span>}
                </div>
                <div className="p-5 bg-white">
                  <h4 className="font-black text-base text-neutral-900 uppercase tracking-tight mb-4">{item.name}</h4>
                  <div className="flex justify-between items-end border-t border-neutral-200 pt-3">
                    <span className="text-xs font-bold text-neutral-400 uppercase">Price</span>
                    <span className="font-black text-xl text-red-600">{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. MINUMAN & MENU LAIN */}
        <div className="grid md:grid-cols-12 gap-12 items-start">
          {/* List Minuman */}
          <div className="md:col-span-7 bg-neutral-50 border-2 border-neutral-900 p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl font-black uppercase tracking-wider border-b-4 border-red-600 pb-1 mb-6 inline-block">
              Minuman
            </h3>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1">
              {minuman.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-3 border-b border-neutral-200 text-sm">
                  <span className="font-bold text-neutral-900 uppercase tracking-tight">{item.name}</span>
                  <span className="font-black text-red-600 text-base">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* List Menu Lain */}
          <div className="md:col-span-5 bg-neutral-50 border-2 border-neutral-900 p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl font-black uppercase tracking-wider border-b-4 border-red-600 pb-1 mb-6 inline-block">
              Menu Lain
            </h3>
            <div className="space-y-1">
              {menuLain.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-3 border-b border-neutral-200 text-sm">
                  <span className="font-bold text-neutral-900 uppercase tracking-tight">{item.name}</span>
                  <span className="font-black text-red-600 text-base">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}