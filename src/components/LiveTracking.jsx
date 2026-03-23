import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Map, Search } from 'lucide-react';

const LiveTracking = () => {
  const containerRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Glow and map scale up interaction
      gsap.fromTo('.map-bg', 
        { scale: 1.1, opacity: 0.3 },
        { 
          scale: 1, 
          opacity: 0.8, 
          duration: 1.5,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 50%',
          }
        }
      );

      gsap.from(formRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%',
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="tracking" className="relative py-32 bg-[#F4F6F9] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0 map-bg pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" 
          alt="World Map Graphic" 
          className="w-full h-full object-cover grayscale opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F4F6F9] to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
        <div className="mb-12">
          <Map className="mx-auto text-[#00D2FF] mb-6" size={48} />
          <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-[#0B0E14] mb-4 uppercase">
            Live Global Tracking
          </h2>
          <p className="font-body text-gray-600 text-lg">
            Enter your AWB or Container Number to visualize your shipment's journey in real-time.
          </p>
        </div>

        <form ref={formRef} className="glass-card bg-white/80 p-2 sm:p-4 rounded-3xl shadow-2xl flex flex-col sm:flex-row gap-4 border border-gray-200">
          <input 
            type="text" 
            placeholder="e.g. OMNI-123456789" 
            className="flex-1 px-6 py-4 bg-transparent outline-none font-body text-lg focus:ring-0 placeholder:text-gray-400 text-gray-900" 
          />
          <button type="button" className="bg-[#0B0E14] text-white hover:bg-[#FF5A00] px-8 py-4 sm:rounded-2xl rounded-xl font-heading font-black tracking-widest uppercase transition-all flex justify-center items-center gap-2 group shadow-xl">
            <Search size={20} className="group-hover:scale-110 transition-transform" /> Track
          </button>
        </form>
      </div>
    </section>
  );
};

export default LiveTracking;
