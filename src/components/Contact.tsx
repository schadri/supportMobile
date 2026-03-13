'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Upload, Paperclip } from 'lucide-react';
import { useState, useRef } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    device: '',
    message: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<null | 'success' | 'error' | 'submitting'>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('email', formData.email);
    submitData.append('device', formData.device);
    submitData.append('message', formData.message);
    
    if (file) {
      submitData.append('file', file);
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: submitData,
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', device: '', message: '' });
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        setTimeout(() => setStatus(null), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(null), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-3">Contáctanos</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">¿Problemas con tu Equipo?</h3>
          <p className="text-slate-400 text-lg">
            Cuéntanos qué falla presenta tu dispositivo y te enviaremos una cotización gratuita en horas. Sin compromiso.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-8"
          >


            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-500/20">
                <FaWhatsapp className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Escribinos a nuestro WhatsApp</h4>
                <p className="text-slate-400">
                  <a href="https://wa.me/5491123351610" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                    +54 9 11 2335-1610
                  </a>
                  <br />Lun-Sáb: 9am - 7pm
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-pink-500/20">
                <Mail className="h-6 w-6 text-pink-400" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Escríbenos</h4>
                <p className="text-slate-400">soporte@frpkill.com<br />cotizaciones@frpkill.com</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 shadow-2xl">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Tu Nombre</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-500"
                    placeholder="Juan Pérez"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Correo Electrónico</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-500"
                    placeholder="juan@ejemplo.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="device" className="block text-sm font-medium text-slate-300 mb-2">Equipo y Problema</label>
                <input
                  type="text"
                  id="device"
                  required
                  value={formData.device}
                  onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-500"
                  placeholder="ej. Moto G20 - Bloqueo de Cuenta"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Detalles Adicionales</label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-500 resize-none"
                  placeholder="Cuéntanos un poco más sobre cómo sucedió..."
                ></textarea>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-300 mb-2">Adjuntar Imagen (Opcional)</label>
                <div 
                  className="w-full bg-slate-900 border border-dashed border-slate-700 rounded-xl px-4 py-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500/50 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  {file ? (
                    <div className="flex flex-col items-center text-center">
                      <Paperclip className="h-8 w-8 text-blue-400 mb-2" />
                      <p className="text-sm text-white font-medium">{file.name}</p>
                      <p className="text-xs text-slate-400 mt-1">Haga clic para cambiar la imagen</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center">
                      <Upload className="h-8 w-8 text-slate-500 mb-2" />
                      <p className="text-sm text-slate-300">Haz clic para subir una captura o foto</p>
                      <p className="text-xs text-slate-500 mt-1">PNG, JPG, JPEG hasta 5MB</p>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enviando...
                  </span>
                ) : status === 'success' ? (
                  <span className="text-green-300">¡Mensaje Enviado con Éxito!</span>
                ) : status === 'error' ? (
                  <span className="text-red-300">Error al enviar. Intenta de nuevo.</span>
                ) : (
                  <>
                    Solicitar Cotización Gratis
                    <Send className="h-5 w-5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
