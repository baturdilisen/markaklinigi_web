import React, { useState } from 'react';
import { Terminal, ChevronRight, AlertCircle, Activity, RefreshCcw } from 'lucide-react';
import { BrandAuditRequest } from '../types';
import { generateBrandAudit } from '../services/geminiService';

const BrandHealthCheck: React.FC = () => {
  const [formData, setFormData] = useState<BrandAuditRequest>({
    brandName: '',
    industry: '',
    targetAudience: '',
    mainChallenge: '',
  });

  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const auditResult = await generateBrandAudit(formData);
      setResult(auditResult);
    } catch (err) {
      setError("Bağlantı hatası.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="audit" className="bg-brand-gray py-24 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-0 border border-white/10">
          
          {/* Left Info */}
          <div className="p-12 lg:p-20 border-b lg:border-b-0 lg:border-r border-white/10 bg-brand-black flex flex-col justify-center">
            <div className="mb-8">
               <span className="inline-block px-3 py-1 bg-brand-red/20 text-brand-red text-xs font-mono uppercase tracking-widest mb-6 border border-brand-red/20">
                 AI DIAGNOSTIC V2.0
               </span>
               <h2 className="text-5xl lg:text-7xl font-display font-bold text-white tracking-tighter mb-6 leading-none">
                 MARKA <br />CHECK-UP
               </h2>
               <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                 Yapay zeka destekli algoritmamızla markanızın sağlık durumunu analiz edin ve anında reçete alın.
               </p>
            </div>

            <div className="space-y-4 mt-8">
               <div className="flex items-center gap-4 text-sm text-gray-500 font-mono uppercase tracking-wider">
                 <span className="w-2 h-2 bg-green-500"></span> Online
               </div>
               <div className="flex items-center gap-4 text-sm text-gray-500 font-mono uppercase tracking-wider">
                 <span className="w-2 h-2 bg-brand-red animate-pulse"></span> Scanning
               </div>
            </div>
          </div>

          {/* Right Form / Terminal */}
          <div className="p-12 lg:p-20 bg-[#080808] relative">
            <div className="absolute top-0 right-0 p-4">
              <Terminal className="text-white/20 w-6 h-6" />
            </div>

            {!result ? (
              <form onSubmit={handleSubmit} className="space-y-8 font-mono">
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 uppercase tracking-widest block">// Marka Adı</label>
                  <input
                    type="text"
                    name="brandName"
                    required
                    value={formData.brandName}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white text-lg focus:border-brand-red focus:outline-none transition-colors placeholder-white/10"
                    placeholder="Marka ismini girin..."
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 uppercase tracking-widest block">// Sektör</label>
                    <input
                      type="text"
                      name="industry"
                      required
                      value={formData.industry}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-b border-white/20 py-4 text-white text-lg focus:border-brand-red focus:outline-none transition-colors placeholder-white/10"
                      placeholder="Sektör..."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-500 uppercase tracking-widest block">// Hedef Kitle</label>
                    <input
                      type="text"
                      name="targetAudience"
                      required
                      value={formData.targetAudience}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-b border-white/20 py-4 text-white text-lg focus:border-brand-red focus:outline-none transition-colors placeholder-white/10"
                      placeholder="Kitle..."
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-gray-500 uppercase tracking-widest block">// Semptomlar</label>
                  <textarea
                    name="mainChallenge"
                    rows={2}
                    required
                    value={formData.mainChallenge}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white text-lg focus:border-brand-red focus:outline-none transition-colors placeholder-white/10 resize-none"
                    placeholder="Karşılaştığınız sorun nedir?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-8 group relative py-5 bg-white text-black font-bold uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? 'Processing...' : 'Analizi Başlat'}
                    {!loading && <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </span>
                </button>
              </form>
            ) : (
              <div className="h-full flex flex-col animate-fade-in">
                <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                   <div className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-sm">
                     <Activity size={18} /> Analysis Complete
                   </div>
                   <button onClick={() => setResult(null)} className="text-gray-500 hover:text-white transition-colors">
                     <RefreshCcw size={16} />
                   </button>
                </div>
                
                <div className="flex-grow font-mono text-sm md:text-base text-gray-300 leading-relaxed whitespace-pre-line overflow-y-auto custom-scrollbar pr-4">
                  {result}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <a href="#contact" className="block w-full text-center py-4 bg-white/5 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                    Uzman Görüşü Al
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandHealthCheck;