import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Settings, HeartPulse, ShoppingCart, Cpu } from 'lucide-react';

const industries = [
  { 
    id: '01',
    name: 'Automotive', 
    icon: Settings,
    color: '#FF5A00',
    img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2666&auto=format&fit=crop', 
    desc: 'Just-In-Time (JIT) manufacturing requires zero-fault supply chains. OmniRoute synchronizes direct-to-factory parts delivery, reducing assembly line downtime margins by 99.4%.',
    metric: '12K+ Parts Shipped Daily'
  },
  { 
    id: '02',
    name: 'Healthcare', 
    icon: HeartPulse,
    color: '#00D2FF',
    img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2630&auto=format&fit=crop', 
    desc: 'Life-saving pharmaceuticals cannot wait at customs. We guarantee end-to-end active cold chain monitoring (±0.5°C) and priority runway clearance globally.',
    metric: '100% Cold-Chain Integrity'
  },
  { 
    id: '03',
    name: 'E-Commerce', 
    icon: ShoppingCart,
    color: '#10B981',
    img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2670&auto=format&fit=crop', 
    desc: 'Consumer expectations demand next-day fulfillment. We provide fully automated warehouse robotics integration and hyper-local last-mile delivery fleets.',
    metric: 'Sub-24h Fulfillment'
  },
  { 
    id: '04',
    name: 'High-Tech', 
    icon: Cpu,
    color: '#8B5CF6',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop', 
    desc: 'Semiconductors and aerospace components require extreme security. Our high-tech corridors feature armed escorts, GPS micro-tracking, and shock-absorbent telemetry.',
    metric: 'Zero Security Breaches'
  },
];

const IndustriesPage = () => {
  const containerRef = useRef(null);
  const heroTextRef = useRef(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Hero Entrance
      gsap.fromTo(heroTextRef.current.children, 
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.1 }
      );

      // Industry Panels Parallax & Reveal
      const panels = gsap.utils.toArray('.ind-panel');
      panels.forEach((panel) => {
        const img = panel.querySelector('.ind-img');
        const content = panel.querySelector('.ind-content');

        // Image Parallax
        gsap.to(img, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });

        // Content Slide In
        gsap.fromTo(content, 
          { x: 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: 'top 60%'
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-24 bg-[#0B0E14] min-h-screen text-white overflow-hidden">
      
      {/* Editorial Hero */}
      <div className="container mx-auto px-6 lg:px-12 text-center mb-16 md:mb-32 min-h-[50vh] md:h-[50vh] flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 z-0 opacity-10 blur-3xl bg-[radial-gradient(circle_at_center,_#00D2FF_0%,_transparent_50%)]"></div>
        
        <div ref={heroTextRef} className="relative z-10 pt-8 md:pt-0 pb-4 md:pb-0">
          <p className="text-[#FF5A00] tracking-[0.2em] md:tracking-[0.3em] font-heading font-black mb-4 md:mb-6 uppercase text-xs md:text-base">
            Sector Specific Intelligence
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-[7rem] font-heading font-black tracking-tighter uppercase mb-6 md:mb-8 leading-[0.9] md:leading-[0.85] flex flex-col">
            <span>Engineering For</span>
            <span className="text-transparent text-border pt-0 md:pt-2">Extremes.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto font-body font-light px-4 md:px-0">
            Generic supply chains fail under pressure. OmniRoute architects radically specialized, sector-specific transport networks built for zero-fault tolerance.
          </p>
        </div>
      </div>

      {/* Parallax Industry Sections */}
      <div className="container mx-auto px-6 lg:px-12 flex flex-col gap-24 lg:gap-48 pb-12">
        {industries.map((ind, i) => (
          <div key={i} className={`ind-panel relative w-full flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-0 mt-8 lg:mt-0`}>
             
             {/* Huge Background Number */}
             <div className="absolute top-[30%] md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem] sm:text-[15rem] md:text-[30rem] font-heading font-black text-white/[0.03] tracking-tighter mix-blend-overlay z-0 pointer-events-none leading-none">
               {ind.id}
             </div>

             {/* Image Mask Container */}
             <div className="w-full lg:w-[65%] h-[40vh] md:h-[70vh] rounded-[2rem] md:rounded-[3rem] overflow-hidden relative z-10 border border-white/10 shadow-2xl">
               <div className="absolute inset-0 bg-[#0B0E14] opacity-20 z-10 mix-blend-multiply"></div>
               <img 
                 src={ind.img} 
                 alt={ind.name} 
                 className="ind-img w-full h-[120%] object-cover -translate-y-[10%]" 
               />
               
               {/* Tech Badge Overlay */}
               <div className="absolute top-8 left-8 z-20 glass-card px-6 py-3 rounded-full border border-white/20 flex items-center gap-3 backdrop-blur-xl bg-black/40">
                 <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ind.color }}></div>
                 <span className="text-xs font-heading font-bold tracking-widest uppercase text-white">Live Operations</span>
               </div>
             </div>
             
             {/* Floating Info Card */}
             <div className={`ind-content w-full lg:w-[45%] relative z-20 ${i % 2 !== 0 ? 'lg:-mr-16' : 'lg:-ml-16'} mt-[-10vh] lg:mt-0`}>
                <div className="glass-card bg-[#111620]/90 backdrop-blur-2xl p-10 md:p-14 rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                   <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8" style={{ backgroundColor: `${ind.color}20` }}>
                     <ind.icon size={32} color={ind.color} />
                   </div>
                   
                   <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white uppercase">{ind.name}</h3>
                   <p className="text-gray-400 font-body text-lg leading-relaxed mb-8 border-l-2 pl-6" style={{ borderColor: ind.color }}>
                     {ind.desc}
                   </p>
                   
                   <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                     <div>
                       <div className="text-sm text-gray-500 uppercase tracking-widest font-heading font-bold mb-1">Key Performance</div>
                       <div className="text-xl font-bold font-body text-white">{ind.metric}</div>
                     </div>
                   </div>
                </div>
             </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default IndustriesPage;
