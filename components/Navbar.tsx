import React, { useState, useEffect } from 'react';
import { Menu, X, Plus } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Hakkımızda', href: '#home' },
    { label: 'Hizmetler', href: '#services' },
    { label: 'Check-Up', href: '#audit' },
    { label: 'Projeler', href: '#portfolio' },
    { label: 'İletişim', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'glass-nav border-white/10 py-4' : 'bg-transparent border-transparent py-8'}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center z-50">
            <a href="#" className="group flex items-center gap-2">
               <div className="w-8 h-8 bg-brand-red flex items-center justify-center text-black font-bold transform group-hover:rotate-90 transition-transform duration-500">
                 <Plus strokeWidth={4} className="w-5 h-5" />
               </div>
              <span className="text-2xl font-display font-bold tracking-tighter text-white uppercase leading-none">
                Marka<span className="font-light opacity-70">Kliniği</span>
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-xs font-bold tracking-[0.2em] text-gray-400 hover:text-white transition-colors uppercase group py-2"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-red group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <a
              href="#audit"
              className="ml-4 px-6 py-2 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-brand-red hover:text-white transition-all duration-300"
            >
              Start Analysis
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-brand-red transition-colors"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-brand-black z-40 transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
         <div className="flex flex-col justify-center items-center h-full space-y-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-4xl font-display font-bold text-white hover:text-brand-red transition-colors uppercase tracking-tight"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#audit"
              onClick={() => setIsOpen(false)}
              className="mt-8 px-8 py-4 border border-white/20 text-white font-bold tracking-widest uppercase"
            >
              Analizi Başlat
            </a>
         </div>
      </div>
    </nav>
  );
};

export default Navbar;