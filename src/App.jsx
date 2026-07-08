import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import MenuSection from "./sections/MenuSection";
import LocationSection from "./sections/LocationSection";

export default function App() {
  return (
    <div className="bg-neutral-900 text-white min-h-screen font-sans selection:bg-red-700 w-full overflow-x-hidden antialiased">
      <Navbar />

      <main className="w-full flex flex-col px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16 lg:space-y-24 py-6">
        <Hero />
        <MenuSection />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}
