import React, { useState } from 'react';
import { STATIC_SLOKAS, SCHOLARS } from './data';
import { SlokaCard } from './components/SlokaCard';
import { ChatInterface } from './components/ChatInterface';
import { TopicCategory } from './types';
import { 
  Sparkles, Compass, Activity, 
  Scale, Binary, Leaf, MessageSquare, ArrowDown, BookOpen
} from 'lucide-react';

// Map icons to topics
const topicConfig: Record<string, any> = {
  [TopicCategory.ASTRONOMY]: { icon: Compass, title: 'Celestial Mechanics & Time' },
  [TopicCategory.MATHEMATICS]: { icon: Binary, title: 'Mathematics & Sacred Geometry' },
  [TopicCategory.COSMOLOGY]: { icon: Sparkles, title: 'Cosmic Origins & Cycles' },
  [TopicCategory.PHYSICS]: { icon: AtomIcon, title: 'Atomic Theory & Energy' },
  [TopicCategory.MEDICINE]: { icon: Activity, title: 'The Science of Life (Ayurveda)' },
  [TopicCategory.GENERAL_SCIENCE]: { icon: Leaf, title: 'Ecological & Biological Wisdom' },
  [TopicCategory.METALLURGY]: { icon: Scale, title: 'Alchemy & Metallurgy' },
};

function AtomIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1" />
      <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" />
      <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" />
    </svg>
  );
}

const App: React.FC = () => {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-[#ffd700] selection:text-[#0f0c29] bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-[#f0e6d2] overflow-x-hidden">
      
      {/* Hero Section */}
      <header className="min-h-screen flex flex-col items-center justify-center text-center p-8 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#ffd700] rounded-full filter blur-[150px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff8c00] rounded-full filter blur-[150px] opacity-5"></div>

        <div className="relative z-10 animate-[fadeIn_1.5s_ease-in]">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#ff8c00] to-[#ffd700] drop-shadow-[0_0_15px_rgba(255,215,0,0.3)] font-heading uppercase tracking-widest">
            Veda Vijnana
          </h1>
          <p className="text-xl md:text-2xl text-[#d4af37] max-w-3xl mx-auto font-serif italic mb-2">
            Unveiling the Scientific Brilliance of Ancient Vedic Wisdom
          </p>
          <p className="text-[#c9b896] mt-4 tracking-wider uppercase text-sm font-bold opacity-80">
            Mathematics • Astronomy • Cosmology • Medicine
          </p>
        </div>

        <div className="absolute bottom-10 animate-bounce text-[#ffd700]">
           <ArrowDown className="w-8 h-8 opacity-70" />
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Evidence Cards Grid */}
        <section className="mb-32 animate-[fadeInUp_1s_ease-out]">
          <h2 className="text-4xl text-[#ffd700] text-center mb-16 relative font-heading">
             Empirical Foundations of Antiquity
            <span className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent"></span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">🔢</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Mathematical Precision</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">The Vedic seers conceptualized the abstract void (Shunya), the decimal system, and algebraic structures millennia before their adoption in the West.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">🌌</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Astronomical Mastery</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">Ancient texts rigorously charted planetary orbits, predicted eclipses, and calculated cosmic cycles with observations that rival modern precision.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">⚛️</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Subatomic Intuition</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">The Vaisheshika school proposed the 'Paramanu' (atom) as the indivisible building block of matter, foreshadowing quantum atomic theory.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#ffd700]/20 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_20px_40px_rgba(255,215,0,0.1)] hover:border-[#ffd700]/50 group">
              <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform">🌍</span>
              <h3 className="text-xl text-[#ffd700] font-bold mb-3">Cosmic Architecture</h3>
              <p className="text-[#c9b896] text-sm leading-relaxed">Vedic cosmology envisioned a cyclical, multiverse reality operating on time scales of billions of years, aligning with modern astrophysics.</p>
            </div>
          </div>
        </section>

        {/* Scholars Section - Redesigned (Text Only, No Images) */}
        <section className="mb-32">
          <h2 className="text-4xl text-[#ffd700] text-center mb-16 relative font-heading">
             The Forgotten Architects of Wisdom
            <span className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent"></span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {SCHOLARS.map((scholar, index) => (
                <div key={index} className="bg-gradient-to-br from-[#1a163a] to-[#2a245a] border-l-4 border-[#ffd700] rounded-r-xl p-8 hover:shadow-[0_0_30px_rgba(255,215,0,0.15)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                         <Sparkles className="w-16 h-16 text-[#ffd700]" />
                    </div>
                    
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl text-[#ffd700] font-heading font-bold">{scholar.name}</h3>
                        <span className="bg-[#ffd700]/10 text-[#ffd700] text-xs font-bold px-3 py-1 rounded-full border border-[#ffd700]/20">
                           {scholar.period}
                        </span>
                    </div>
                    
                    <p className="text-[#8b7355] text-xs uppercase tracking-widest font-bold mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#ffd700] rounded-full"></span>
                        {scholar.field}
                    </p>
                    
                    <p className="text-[#d4af37] text-sm leading-relaxed font-serif">
                        "{scholar.contribution}"
                    </p>
                </div>
             ))}
          </div>
        </section>

        {/* Dynamic Sloka Library */}
        <div id="library">
           {Object.keys(topicConfig).map((catKey) => {
              const category = catKey as TopicCategory;
              const slokas = STATIC_SLOKAS.filter(s => s.category === category);
              const config = topicConfig[category];
              
              if (slokas.length === 0) return null;

              return (
                <section key={category} className="mb-24">
                   <div className="flex items-center gap-4 mb-10 border-b border-[#ffd700]/20 pb-4">
                      <div className="p-3 bg-[#ffd700]/10 rounded-full">
                         <config.icon className="w-8 h-8 text-[#ffd700]" />
                      </div>
                      <h2 className="text-3xl text-[#f0e6d2] font-heading">{config.title}</h2>
                   </div>
                   
                   <div className="grid md:grid-cols-2 gap-8">
                      {slokas.map((sloka, idx) => (
                         <SlokaCard key={idx} sloka={sloka} index={idx} />
                      ))}
                   </div>
                </section>
              );
           })}
        </div>

        {/* CTA */}
        <div className="text-center py-16 bg-gradient-to-r from-[#ffd700]/10 to-[#ff8c00]/5 rounded-3xl border border-[#ffd700]/20 mb-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent"></div>
            <h2 className="text-3xl text-[#ffd700] mb-4 font-heading">Embark on the Path of Wisdom</h2>
            <p className="text-[#d4af37] mb-8 max-w-2xl mx-auto">Explore the deep connections between ancient insight and modern scientific discovery through our interactive guide.</p>
            <button 
              onClick={() => setShowChat(true)}
              className="inline-block px-12 py-4 bg-gradient-to-r from-[#ffd700] to-[#ff8c00] text-[#0f0c29] rounded-full font-bold text-lg hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,215,0,0.3)] transition-all shadow-[0_10px_30px_rgba(255,215,0,0.2)]"
            >
               Consult the Vedic Archive
            </button>
        </div>

      </div>

      {/* Footer */}
      <footer className="text-center py-8 bg-[#000000]/30 text-[#8b7355] border-t border-[#302b63]">
        <p className="mb-2 text-lg font-heading text-[#ffd700]">Veda Vijnana</p>
        <p className="text-sm">Bridging Ancient Wisdom and Modern Science</p>
      </footer>

      {/* Floating Chat Button */}
      {!showChat && (
        <button 
          onClick={() => setShowChat(true)}
          className="fixed bottom-8 right-8 z-40 p-4 bg-[#ffd700] text-[#0f0c29] rounded-full shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:scale-110 transition-transform animate-pulse"
        >
          <MessageSquare className="w-6 h-6" />
        </button>
      )}

      {showChat && <ChatInterface onClose={() => setShowChat(false)} />}
    </div>
  );
};

export default App;
