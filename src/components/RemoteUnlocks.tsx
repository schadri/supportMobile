'use client';

import { motion } from 'framer-motion';
import { Globe, AlertTriangle, Download, RefreshCw, CreditCard, Undo2, Usb, CheckCircle2 } from 'lucide-react';

export default function RemoteUnlocks() {
  return (
    <section id="remote-unlocks" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium text-sm mb-6">
              <Globe className="h-4 w-4" />
              Servicio Remoto
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Desbloqueos a Distancia</h2>
            <p className="text-slate-400 text-lg">
              Si no puedes visitarnos, nosotros vamos a tu computadora. Realizamos desbloqueos remotos de manera segura y transparente.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Rules & Guarantees */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-amber-500" />
                Términos y Garantía
              </h3>

              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <Undo2 className="h-6 w-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Política de Reembolso</h4>
                    <p className="text-slate-400 mt-1 text-sm leading-relaxed">
                      El desbloqueo no es 100% asegurado en todos los casos. En caso de no poder realizarse el desbloqueo por falla técnica, se cobrará un monto fijo de $10.000 pesos por el intento, el cual será descontado al momento de devolver el dinero restante.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <CreditCard className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Pago Anticipado</h4>
                    <p className="text-slate-400 mt-1 text-sm leading-relaxed">
                      Para iniciar el proceso remoto, solicitamos el pago anticipado del servicio. Tu dinero está totalmente respaldado por nuestra política de reembolso total.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Instructions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-blue-900/40 to-slate-800/80 p-8 rounded-3xl border border-blue-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-500/20 blur-2xl rounded-full"></div>

              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
                <Usb className="h-6 w-6 text-blue-400" />
                Requisitos para el Desbloqueo
              </h3>

              <p className="text-slate-300 mb-6 text-sm relative z-10">
                Para que nuestros técnicos puedan acceder a tu dispositivo de forma remota y segura, necesitarás una PC con Windows e internet estable.
              </p>

              <div className="space-y-4 relative z-10">
                <div className="flex items-start gap-3">
                  <div className="flex bg-blue-500/20 text-blue-400 font-bold rounded-full w-6 h-6 items-center justify-center flex-shrink-0 text-sm mt-0.5">1</div>
                  <div>
                    <p className="text-white font-medium text-sm">Descarga el Software</p>
                    <p className="text-slate-400 text-sm mt-1">
                      Descarga e instala <a href="https://www.usb-over-network.com/usb-over-network.html" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">Free USB over Network (Client)</a> desde la página oficial.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex bg-blue-500/20 text-blue-400 font-bold rounded-full w-6 h-6 items-center justify-center flex-shrink-0 text-sm mt-0.5">2</div>
                  <div>
                    <p className="text-white font-medium text-sm">Instalación Clásica</p>
                    <p className="text-slate-400 text-sm mt-1">
                      Ejecuta el instalador y sigue los pasos predeterminados (Siguiente {'>'} Siguiente). Es un proceso rápido y sencillo.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex bg-red-500/20 text-red-400 font-bold rounded-full w-6 h-6 items-center justify-center flex-shrink-0 text-sm mt-0.5"><RefreshCw className="w-3 h-3" /></div>
                  <div>
                    <p className="text-white font-medium text-sm">Reinicio Obligatorio</p>
                    <p className="text-red-300/80 text-sm mt-1">
                      <strong className="text-red-300 font-bold">¡IMPORTANTE!</strong> Al finalizar la instalación, debes reiniciar tu computadora para que los controladores USB virtuales se instalen correctamente.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex bg-blue-500/20 text-blue-400 font-bold rounded-full w-6 h-6 items-center justify-center flex-shrink-0 text-sm mt-0.5">4</div>
                  <div>
                    <p className="text-white font-medium text-sm">Conecta y Contacta</p>
                    <p className="text-slate-400 text-sm mt-1">
                      Conecta tu dispositivo encendido (o en el modo indicado por el técnico) y mándanos un mensaje para iniciar el trabajo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-700/50 flex justify-center">
                <a
                  href="https://www.usb-over-network.com/usb-over-network.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors border border-slate-700"
                >
                  <Download className="h-5 w-5 text-blue-400" />
                  Ir a USB over Network
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
