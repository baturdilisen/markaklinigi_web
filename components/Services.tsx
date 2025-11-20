import React from 'react';
import { Megaphone, Search, PenTool, BarChart3, Video, Users, Plus } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'Sosyal Medya',
    description: 'Topluluk yönetimi ve içerik stratejisi.',
    icon: 'megaphone'
  },
  {
    id: '2',
    title: 'SEO & Performans',
    description: 'Veri odaklı büyüme ve optimizasyon.',
    icon: 'search'
  },
  {
    id: '3',
    title: 'Kreatif Tasarım',
    description: 'Görsel kimlik ve UI/UX deneyimi.',
    icon: 'pen'
  },
  {
    id: '4',
    title: 'Strateji',
    description: 'Pazar konumu ve rakip analizi.',
    icon: 'chart'
  },
  {
    id: '5',
    title: 'Prodüksiyon',
    description: 'Film, fotoğraf ve post-prodüksiyon.',
    icon: 'video'
  },
  {
    id: '6',
    title: 'PR & İtibar',
    description: 'Kriz yönetimi ve medya ilişkileri.',
    icon: 'users'
  }
];

const IconMap: Record<string, React.FC<any>> = {
  megaphone: Megaphone,
  search: Search,
  pen: PenTool,
  chart: BarChart3,
  video: Video,
  users: Users,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="bg-brand-black relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        
        {/* Intro Block */}
        <div className="p-12 lg:p-16 border-b border-r border-white/10 flex flex-col justify-between min-h-[300px]">
           <div>
             <h2 className="text-5xl font-display font-bold text-white tracking-tighter mb-6">
               TEDAVİLER
             </h2>
             <p className="text-gray-400 font-light leading-relaxed">
               Kapsamlı tanı ve müdahale yöntemlerimizle markanızı iyileştiriyoruz.
             </p>
           </div>
           <div className="mt-8">
             <div className="w-12 h-1 bg-brand-red"></div>
           </div>
        </div>

        {/* Service Items */}
        {services.map((service, index) => {
          const Icon = IconMap[service.icon];
          return (
            <div 
              key={service.id} 
              className="group relative p-12 lg:p-16 border-b border-r border-white/10 hover:bg-white/5 transition-all duration-500 flex flex-col justify-between h-full min-h-[300px] cursor-pointer"
            >
              <div className="flex justify-between items-start mb-8">
                <span className="text-xs font-mono text-gray-600">0{index + 1}</span>
                <div className="transform transition-all duration-500 group-hover:scale-125 group-hover:text-brand-red group-hover:rotate-6">
                  <Icon size={36} strokeWidth={1} className="text-gray-400 transition-colors duration-300" />
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-3 uppercase tracking-wide group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>
              </div>

              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Plus className="text-brand-red" />
              </div>
            </div>
          );
        })}
        
        {/* Fill Empty Grid Spaces if needed */}
        <div className="hidden lg:block p-12 lg:p-16 border-b border-white/10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
        <div className="hidden lg:block p-12 lg:p-16 border-b border-r border-white/10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>

      </div>
    </section>
  );
};

export default Services;