'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28">
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <div className="relative w-72 h-24 flex items-center justify-center">
              {/* Efecto de brillo detrás del logo */}
              <div className="absolute inset-x-8 inset-y-2 bg-blue-500/30 blur-md rounded-full z-0"></div>
              <Image
                src="/logo.png"
                alt="FRP KILL Logo"
                fill
                className="object-contain relative z-10"
                priority
              />
            </div>
          </div>

          <div className="hidden md:ml-10 md:flex md:items-center md:space-x-8">
            <a href="#services" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Servicios</a>
            <a href="#why-us" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Por Qué Elegirnos</a>
            <a href="#remote-unlocks" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">A Distancia</a>
            <a href="#contact" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Contacto</a>

            <a href="#contact" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)]">
              Cotización Gratis
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Servicios</a>
            <a href="#why-us" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Por Qué Elegirnos</a>
            <a href="#remote-unlocks" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">A Distancia</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block w-full text-center mt-4 px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium">
              Cotización Gratis
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
