'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Wrench, ShieldCheck, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden pt-20">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-blue-400 font-medium text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
              </span>
              Especialistas en Desbloqueos FRP
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Eliminamos tu <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Cuenta Google
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-xl">
              ¿Olvidaste tu contraseña? Somos expertos en saltar la seguridad FRP de forma rápida y segura. Recupera el acceso a tu celular hoy mismo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              >
                Agendar Consulta
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="flex items-center justify-center px-8 py-4 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-semibold text-lg transition-colors border border-slate-700"
              >
                Nuestros Servicios
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800">
              <div className="flex flex-col gap-2">
                <Wrench className="h-6 w-6 text-blue-400" />
                <p className="text-white font-medium">Bypass Seguro</p>
                <p className="text-sm text-slate-400">Sin riesgo de brick</p>
              </div>
              <div className="flex flex-col gap-2">
                <Clock className="h-6 w-6 text-purple-400" />
                <p className="text-white font-medium">Desbloqueo Rápido</p>
                <p className="text-sm text-slate-400">En minutos</p>
              </div>
              <div className="flex flex-col gap-2">
                <ShieldCheck className="h-6 w-6 text-green-400" />
                <p className="text-white font-medium">100% Seguro</p>
                <p className="text-sm text-slate-400">Rembolso en caso de no poderse concluir el desbloqueo</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Abstract/Device representation */}
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-tr from-slate-900 to-slate-800 border border-slate-700 shadow-2xl flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-slate-800/[0.2] bg-[size:20px_20px]" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="relative w-64 h-[500px] rounded-[3rem] border-[8px] border-slate-950 bg-slate-900 shadow-[0_0_50px_rgba(59,130,246,0.2)] overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-6 bg-slate-950 rounded-b-3xl w-1/2 mx-auto" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <Wrench className="h-16 w-16 text-blue-400 opacity-50" />
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
