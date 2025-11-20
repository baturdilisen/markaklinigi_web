import React from 'react';
import { PortfolioItem } from '../types';
import { ArrowUpRight } from 'lucide-react';

const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Lumina',
    category: 'Branding Strategy',
    imageUrl: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Vertex',
    category: 'Web Development',
    imageUrl: 'https://images.unsplash.com/photo-1481487484168-9b930d5520f4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Mono',
    category: 'Visual Identity',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'
  },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="bg-brand-black py-24 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tighter uppercase leading-none">
            Selected <br />Works
          </h2>
          <a href="#" className="mt-6 md:mt-0 group flex items-center gap-2 text-white/60 hover:text-white transition-colors uppercase text-xs font-bold tracking-widest">
            Tümünü Gör <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <div key={item.id} className="group cursor-pointer relative">
              <div className="relative overflow-hidden bg-gray-900 mb-6">
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700 ease-out"
                  />
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                   <span className="px-6 py-3 border border-white/30 text-white text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                     Detayları Gör
                   </span>
                </div>
              </div>
              
              <div className="flex justify-between items-end border-b border-white/10 pb-4 group-hover:border-white transition-colors duration-500">
                <div>
                  <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wide">{item.title}</h3>
                  <span className="text-xs text-brand-red font-mono uppercase tracking-widest mt-1 block">{item.category}</span>
                </div>
                <span className="text-white/20 group-hover:text-white transition-colors">0{item.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;