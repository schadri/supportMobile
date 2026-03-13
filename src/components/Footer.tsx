import { Facebook, Twitter, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="relative w-48 h-16 flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="FRP KILL Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-slate-400 mb-6">
              Tu aliado de confianza para reparaciones de software móvil. Rápidos, fiables y garantizados.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 bg-slate-800 hover:bg-blue-600 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 bg-slate-800 hover:bg-blue-400 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 bg-slate-800 hover:bg-pink-600 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Servicios</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Instalación de SO</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Desbloqueo de Red</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Eliminación de Virus</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Recuperación de Datos</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Optimización Móvil</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Empresa</h4>
            <ul className="space-y-3">
              <li><a href="#why-us" className="text-slate-400 hover:text-blue-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#testimonials" className="text-slate-400 hover:text-blue-400 transition-colors">Testimonios</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-blue-400 transition-colors">Contacto</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Términos de Servicio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Horarios</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex justify-between">
                <span>Lunes - Viernes</span>
                <span>9am - 7pm</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>Sábado</span>
                <span>10am - 5pm</span>
              </li>
              <li className="flex justify-between text-slate-500">
                <span>Domingo</span>
                <span>Cerrado</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} FRP KILL. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
