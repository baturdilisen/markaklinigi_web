import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-brand-black text-white py-24 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Contact Info */}
          <div>
             <span className="text-brand-red font-mono text-sm tracking-widest uppercase block mb-4">
              İletişime Geç
            </span>
            <h2 className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-12 leading-none">
              LET'S <br />TALK
            </h2>

            <div className="space-y-10 font-mono">
              <div className="group">
                <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-2">E-Posta</h4>
                <a href="mailto:info@markaklinigi.com" className="text-xl md:text-2xl text-white hover:text-brand-red transition-colors block">
                  info@markaklinigi.com
                </a>
              </div>

              <div className="group">
                <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-2">Studio</h4>
                <p className="text-xl md:text-2xl text-white leading-relaxed">
                  Büyükdere Cd. No:199<br/>
                  Levent, 34394<br/>
                  İstanbul, TR
                </p>
              </div>

              <div className="group">
                <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-2">Telefon</h4>
                <a href="tel:+902120000000" className="text-xl md:text-2xl text-white hover:text-brand-red transition-colors block">
                  +90 (212) 555 00 00
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 p-10 lg:p-16 border border-white/5">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group relative">
                  <input type="text" className="peer w-full bg-transparent border-b border-white/20 py-4 text-white outline-none focus:border-brand-red transition-colors placeholder-transparent" placeholder="Ad" id="name" />
                  <label htmlFor="name" className="absolute left-0 top-4 text-gray-500 text-sm uppercase tracking-widest transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand-red peer-valid:-top-4 peer-valid:text-xs">Ad Soyad</label>
                </div>
                <div className="group relative">
                  <input type="text" className="peer w-full bg-transparent border-b border-white/20 py-4 text-white outline-none focus:border-brand-red transition-colors placeholder-transparent" placeholder="Şirket" id="company" />
                  <label htmlFor="company" className="absolute left-0 top-4 text-gray-500 text-sm uppercase tracking-widest transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand-red peer-valid:-top-4 peer-valid:text-xs">Şirket</label>
                </div>
              </div>
              
              <div className="group relative">
                <input type="email" className="peer w-full bg-transparent border-b border-white/20 py-4 text-white outline-none focus:border-brand-red transition-colors placeholder-transparent" placeholder="Email" id="email" />
                <label htmlFor="email" className="absolute left-0 top-4 text-gray-500 text-sm uppercase tracking-widest transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand-red peer-valid:-top-4 peer-valid:text-xs">E-Posta</label>
              </div>

              <div className="group relative">
                <textarea rows={4} className="peer w-full bg-transparent border-b border-white/20 py-4 text-white outline-none focus:border-brand-red transition-colors placeholder-transparent resize-none" placeholder="Mesaj" id="message"></textarea>
                <label htmlFor="message" className="absolute left-0 top-4 text-gray-500 text-sm uppercase tracking-widest transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand-red peer-valid:-top-4 peer-valid:text-xs">Mesajınız</label>
              </div>

              <button className="w-full py-5 bg-white text-black font-bold uppercase tracking-widest hover:bg-brand-red hover:text-white transition-colors flex items-center justify-center gap-4 group">
                Gönder <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;