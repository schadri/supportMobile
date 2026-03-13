'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Award, Zap } from 'lucide-react';

export default function Features() {
  return (
    <section id="why-us" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-900/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-purple-900/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-3">Líderes en FRP</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Tu equipo desbloqueado. <br />
              <span className="text-slate-400 text-3xl md:text-4xl">Sin complicaciones.</span>
            </h3>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Sabemos lo frustrante que es quedar fuera de tu propio dispositivo. Por eso utilizamos herramientas profesionales como dongles y software especializado para realizar un bypass de la cuenta de Google (FRP) de manera limpia y definitiva.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Soporte Multimarca</h4>
                  <p className="text-slate-400 mt-1">Eliminamos el bloqueo FRP en Samsung, Motorola, Xiaomi, y cualquier dispositivo Android sin importar la versión.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <Zap className="h-6 w-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Servicio Exprés</h4>
                  <p className="text-slate-400 mt-1">Gran parte de los desbloqueos por cuenta de Google se realizan de forma presencial o remota en cuestión de minutos.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <Award className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Métodos Oficiales</h4>
                  <p className="text-slate-400 mt-1">Usamos metodos de desbloqueo por servidores autorizados para garantizar un trabajo permanente sin re-bloqueos.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-12">
              <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 text-center">
                <h4 className="text-4xl font-extrabold text-white mb-2">500+</h4>
                <p className="text-slate-400 font-medium">Desbloqueos FRP Exitosos</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-3xl border border-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.3)] text-center">
                <h4 className="text-4xl font-extrabold text-white mb-2">100%</h4>
                <div className="flex justify-center text-amber-400 mb-2">★★★★★</div>
                <p className="text-blue-100 font-medium">Garantía de Satisfacción</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 text-center h-full flex flex-col justify-center">
                <h4 className="text-4xl font-extrabold text-white mb-2">Respuesta inmediata</h4>
                <p className="text-slate-400 font-medium">y Soporte Continuo</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
