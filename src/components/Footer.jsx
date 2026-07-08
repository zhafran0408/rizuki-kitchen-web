import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-500 py-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest">RIZUKI KITCHEN STREET FOOD</p>
        <p className="text-[11px] font-medium">&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}