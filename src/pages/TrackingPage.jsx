import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Search, Map, ShieldCheck, Activity, Globe, Satellite } from 'lucide-react';

const TrackingPage = () => {
  const containerRef = useRef(null);
  const radarRef = useRef(null);
  const [trackingId, setTrackingId] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animations
      gsap.fromTo('.track-header', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power4.out', delay: 0.2 }
      );
      
      gsap.fromTo('.track-module',
        { y: 30, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.2)', delay: 0.5 }
      );

      // Radar Sweep Animation
      gsap.to('.radar-sweep', {
        rotation: 360,
        duration: 4,
        repeat: -1,
        ease: 'none',
        transformOrigin: "50% 50%"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    setIsSearching(true);
    // Simulate API search
    setTimeout(() => {
      setIsSearching(false);
      alert(`Simulation Mode: Tracking data for ${trackingId} encrypted and restricted.`);
    }, 1500);
  };

  return (
    <div ref={containerRef} className="pt-32 pb-24 bg-[#0B0E14] min-h-screen text-white relative overflow-hidden">
      
      {/* Background Tech Grid & Map Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle at center, #0B0E14 0%, transparent 100%), radial-gradient(#00D2FF 1px, transparent 1px)', backgroundSize: '100% 100%, 40px 40px' }}>
      </div>

      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10 blur-[2px] pointer-events-none">
         <img 
           src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop" 
           alt="Global Earth Map Dark" 
           className="w-full h-full object-cover mix-blend-screen grayscale"
         />
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center justify-center min-h-[70vh]">
        
        {/* Radar UI Element */}
        <div ref={radarRef} className="w-32 h-32 md:w-48 md:h-48 rounded-full border border-[#00D2FF]/30 relative mb-12 flex items-center justify-center shadow-[0_0_50px_rgba(0,210,255,0.1)] track-header">
           <div className="absolute inset-2 border border-[#00D2FF]/20 rounded-full"></div>
           <div className="absolute inset-8 border border-[#00D2FF]/10 rounded-full"></div>
           <div className="w-2 h-2 bg-[#FF5A00] rounded-full absolute shadow-[0_0_10px_#FF5A00]"></div>
           {/* Radar Sweep Line */}
           <div className="absolute w-1/2 h-1 bg-gradient-to-r from-transparent to-[#00D2FF] left-1/2 top-1/2 origin-left radar-sweep opacity-50 blur-[1px]"></div>
           <Map size={32} className="text-[#00D2FF] z-10 opacity-80" />
        </div>

        <div className="text-center mb-12 track-header w-full max-w-4xl">
          <p className="font-heading font-black tracking-[0.3em] text-[#00D2FF] uppercase text-sm mb-4">
            Global Telemetry Network
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-[6rem] font-heading font-black tracking-tighter uppercase leading-[0.9] mb-6 flex flex-col">
            <span className="text-white">Active Cargo</span>
            <span className="text-transparent text-border">Surveillance.</span>
          </h1>
          <p className="font-body text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Establish a secure geolocation link with your active shipment via our fleet of low-earth orbit satellites and IoT grid.
          </p>
        </div>

        {/* Console Search System */}
        <div className="w-full max-w-3xl track-header mb-24 px-4 sm:px-0">
           <form onSubmit={handleTrack} className="bg-[#111620] border border-white/10 rounded-[2rem] md:rounded-full p-2 flex flex-col md:flex-row items-stretch md:items-center shadow-2xl relative group gap-2 md:gap-0">
              {/* Outer Neon Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF5A00] to-[#00D2FF] rounded-[2rem] md:rounded-full blur opacity-10 group-focus-within:opacity-30 transition-opacity duration-500 z-0 pointer-events-none"></div>
              
              <div className="hidden md:flex w-12 h-12 flex items-center justify-center text-[#FF5A00] pl-4 relative z-10">
                <Search size={24} />
              </div>
              
              <input 
                type="text" 
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                placeholder="ENTER SECURE AWB / ID" 
                className="flex-1 w-full bg-transparent border-none outline-none font-heading font-bold uppercase tracking-[0.1em] md:tracking-widest text-white px-6 py-5 md:py-5 placeholder:text-gray-600 focus:ring-0 relative z-10 text-base md:text-xl text-center md:text-left"
              />
              
              <button 
                type="submit" 
                disabled={isSearching}
                className="w-full md:w-auto bg-[#0B0E14] text-white hover:text-[#0B0E14] hover:bg-white rounded-[1.5rem] md:rounded-full px-8 md:px-12 py-5 md:py-5 font-heading font-black tracking-widest uppercase transition-all flex items-center justify-center gap-3 relative z-10 disabled:opacity-50 min-w-[140px]"
              >
                {isSearching ? <Activity size={20} className="animate-pulse" /> : 'Ping'}
              </button>
           </form>
           <p className="text-center font-body text-[10px] md:text-xs text-gray-500 tracking-widest uppercase mt-4">
             Format expected: OMNI-XXXX-XXXX
           </p>
        </div>

        {/* Intelligence Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          <div className="track-module bg-[#111620] border border-white/5 hover:border-[#00D2FF]/40 transition-colors p-8 rounded-3xl group">
             <Globe size={28} className="text-[#00D2FF] mb-6 group-hover:scale-110 transition-transform" />
             <h4 className="font-heading font-bold text-xl uppercase mb-2">Meter-Level GPS</h4>
             <p className="font-body text-gray-400 text-sm leading-relaxed">
               Continuous ping telemetry connects directly with onboard vehicle micro-sensors.
             </p>
          </div>
          
          <div className="track-module bg-[#111620] border border-white/5 hover:border-[#FF5A00]/40 transition-colors p-8 rounded-3xl group">
             <ShieldCheck size={28} className="text-[#FF5A00] mb-6 group-hover:scale-110 transition-transform" />
             <h4 className="font-heading font-bold text-xl uppercase mb-2">Military-Grade</h4>
             <p className="font-body text-gray-400 text-sm leading-relaxed">
               All route transmissions are encrypted with Advanced Encryption Standard (AES-256).
             </p>
          </div>

          <div className="track-module bg-[#111620] border border-white/5 hover:border-green-400/40 transition-colors p-8 rounded-3xl group">
             <Satellite size={28} className="text-green-500 mb-6 group-hover:scale-110 transition-transform" />
             <h4 className="font-heading font-bold text-xl uppercase mb-2">Uplink Status</h4>
             <p className="font-body text-gray-400 text-sm leading-relaxed flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> 42 Satellites Linked
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackingPage;
