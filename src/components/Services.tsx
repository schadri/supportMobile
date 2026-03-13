'use client';

import { motion } from 'framer-motion';
import { Smartphone, ShieldAlert, Cpu, LockOpen, HardDrive, Zap } from 'lucide-react';

const services = [

  {
    title: 'Desbloqueos FRP',
    description: 'Eliminación de bloqueos por cuenta de Google (FRP).',
    icon: LockOpen,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10'
  },
  {
    title: 'Eliminación de Virus',
    description: 'Limpieza profunda de malware, adware y troyanos que comprometen tu privacidad y ralentizan tu celular.',
    icon: ShieldAlert,
    color: 'text-green-400',
    bg: 'bg-green-400/10'
  },

  {
    title: 'Optimización de Sistema',
    description: 'Aceleramos tu dispositivo eliminando basura del sistema, bloatware de operadoras y optimizando la caché.',
    icon: Zap,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10'
  },
  {
    title: 'Actualizaciones Seguras',
    description: 'Actualizamos a la última versión estable sin riesgo de perder tu información personal.',
    icon: Smartphone,
    color: 'text-amber-400',
    bg: 'bg-amber-400/10'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-3">Qué Hacemos</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Expertos en Software Móvil</h3>
          <p className="text-slate-400 text-lg">
            Especializados en devolverle la vida y fluidez a tu equipo. Soluciones avanzadas de sistema y seguridad para todas las marcas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:bg-slate-800 transition-colors group"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${service.bg} mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`h-7 w-7 ${service.color}`} />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
