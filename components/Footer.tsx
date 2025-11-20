import React from 'react';
import { Instagram, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-black text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-20">
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter text-white/20">
            Marka Kliniği
          </h2>
          <button 
            onClick={scrollToTop}
            className="mt-8 lg:mt-0 w-16 h-16 border border-white/20 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all"
          >
            <ArrowUp size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-16 pb-16">
          <div className="col-span-1 md:col-span-2">
            <p className="text-xl text-white leading-relaxed max-w-md font-light">
              Dijital dünyada iz bırakan markalar yaratmak için strateji, tasarım ve teknolojiyi birleştiriyoruz.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-8 text-brand-red">Site Haritası</h4>
            <ul className="space-y-4 text-gray-400 font-mono text-sm">
              <li><a href="#home" className="hover:text-white transition-colors uppercase tracking-wider">Ana Sayfa</a></li>
              <li><a href="#services" className="hover:text-white transition-colors uppercase tracking-wider">Hizmetler</a></li>
              <li><a href="#audit" className="hover:text-white transition-colors uppercase tracking-wider">Check-Up</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors uppercase tracking-wider">Projeler</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-8 text-brand-red">Takip Et</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-red transition-colors"><Instagram size={24} /></a>
              <a href="#" className="hover:text-brand-red transition-colors"><Linkedin size={24} /></a>
              <a href="#" className="hover:text-brand-red transition-colors"><Twitter size={24} /></a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-[10px] text-gray-600 font-mono uppercase tracking-widest">
          <div>
            &copy; 2024 MARKA KLİNİĞİ
          </div>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Kullanım Koşulları</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;