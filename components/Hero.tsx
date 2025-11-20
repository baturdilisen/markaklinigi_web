import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex flex-col justify-center bg-brand-black overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 w-full mt-12">
        <div className="flex flex-col items-start border-l-2 border-brand-red pl-8 lg:pl-12">
          <span className="text-brand-red font-mono text-sm tracking-[0.3em] mb-4 block animate-pulse">
            SYSTEM STATUS: ONLINE
          </span>

          <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-display font-bold tracking-tighter text-white leading-[0.85] mb-6">
            BRAND <br />
            <span className="text-transparent text-stroke hover:text-white transition-colors duration-700 cursor-default">
              CLINIC
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed font-light mb-10 tracking-wide">
            Veri odaklı strateji ve kreatif zeka ile markanızın <span className="text-white font-medium">DNA'sını yeniden kodluyoruz.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <a 
              href="#audit" 
              className="px-10 py-4 bg-white text-black font-bold tracking-widest uppercase text-sm hover:bg-brand-red hover:text-white transition-all duration-300"
            >
              Check-Up Başlat
            </a>
            <a 
              href="#portfolio" 
              className="px-10 py-4 border border-white/20 text-white font-bold tracking-widest uppercase text-sm hover:bg-white hover:text-black transition-all duration-300"
            >
              İncele
            </a>
          </div>
        </div>
      </div>

      {/* Marquee Section */}
      <div className="absolute bottom-0 w-full border-y border-white/10 bg-black py-4 overflow-hidden z-20">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-center mx-8">
               <span className="text-4xl md:text-5xl font-display font-bold text-white/20 hover:text-brand-red/50 transition-colors uppercase tracking-tight">
                Strateji • Tasarım • Yazılım • Medya •
               </span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-32 right-12 hidden lg:block animate-bounce">
        <ArrowDown className="text-white w-6 h-6" />
      </div>
    </section>
  );
};

export default Hero;