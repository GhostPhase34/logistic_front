import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Services from '../components/Services';
import { Anchor, PlaneTakeoff, Truck, Warehouse, ShieldPlus, Zap, ArrowRight } from 'lucide-react';

const extraServices = [
  {
    icon: Warehouse,
    title: 'Intelligent Warehousing',
    desc: 'Our global network of storage hubs operates on zero-latency supply chain management APIs. Every pallet is tracked on the blockchain and climate-controlled within 0.5°C tolerances.',
    img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2670&auto=format&fit=crop'
  },
  {
    icon: ShieldPlus,
    title: 'Automated Customs Brokerage',
    desc: 'Paperwork induces friction. Omniroute interfaces directly with global customs databases using encrypted EDI frameworks to process commercial invoices before your cargo even docks.',
    img: '/images/customs_brokerage.png'
  },
  {
    icon: Zap,
    title: 'Velocity Express Delivery',
    desc: 'For time-critical logistics, standard air freight isn’t enough. We utilize on-demand chartered flights and dedicated tarmac-to-door courier relays designed for extreme priority cargo.',
    img: '/images/velocity_express.png'
  }
];

const ServicesPage = () => {
  const heroRef = useRef(null);
  const scrollRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Hero reveal
      gsap.fromTo('.svc-title span', 
        { y: 120, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power4.out", delay: 0.2 }
      );
      
      gsap.fromTo('.svc-desc', 
        { opacity: 0, x: -50 }, 
        { opacity: 1, x: 0, duration: 1, delay: 0.6, ease: "power3.out" }
      );

      // Alternate sections scroll animations
      scrollRef.current.forEach((el, index) => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.95, y: 50 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 75%",
            }
          }
        );
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#F4F6F9] min-h-screen text-[#0B0E14] overflow-hidden">
      
      {/* High-End Tech Hero */}
      <section ref={heroRef} className="pt-32 md:pt-40 pb-16 md:pb-24 relative container mx-auto px-6 lg:px-12">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#0B0E14 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-between">
          <div className="md:w-3/5 w-full">
            <h1 className="svc-title text-5xl md:text-7xl lg:text-[8rem] font-heading font-black uppercase leading-[0.85] tracking-tighter flex flex-col overflow-hidden pb-4">
              <span>Strategic</span>
              <span>Cargo</span>
              <span className="text-[#FF5A00]">Operations.</span>
            </h1>
          </div>
          <div className="md:w-2/5 w-full mt-6 md:mt-0">
            <div className="svc-desc bg-white p-6 md:p-8 rounded-[2rem] shadow-xl border-l-4 border-[#00D2FF]">
               <p className="text-lg md:text-xl font-body font-medium text-gray-700 leading-relaxed">
                 We don’t merely offer transportation. We architect comprehensive, end-to-end supply chain ecosystems that execute flawlessly across all global modalities.
               </p>
            </div>
            
            <div className="svc-desc mt-6 md:mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-[#0B0E14] text-white px-4 py-2 rounded-full font-heading font-bold text-xs md:text-sm tracking-widest uppercase">
                <Anchor size={16} className="text-[#00D2FF]"/> Ocean
              </div>
              <div className="flex items-center gap-2 bg-[#0B0E14] text-white px-4 py-2 rounded-full font-heading font-bold text-xs md:text-sm tracking-widest uppercase">
                <PlaneTakeoff size={16} className="text-[#FF5A00]"/> Air
              </div>
              <div className="flex items-center gap-2 bg-[#0B0E14] text-white px-4 py-2 rounded-full font-heading font-bold text-xs md:text-sm tracking-widest uppercase">
                <Truck size={16} className="text-green-500"/> Land
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The existing core services component (Ocean, Air, Land cards) */}
      <div className="-mt-8 md:-mt-16">
        <Services />
      </div>

      {/* Premium Alternating "Ancillary Operations" Features */}
      <section className="py-20 md:py-32 bg-[#0B0E14] text-white relative z-20 rounded-t-[3rem] md:rounded-t-[4rem] -mt-12">
        <div className="container mx-auto px-6 lg:px-12">
          
          <div className="text-center mb-16 md:mb-24 max-w-3xl mx-auto">
            <h4 className="text-[#00D2FF] tracking-widest font-heading font-black mb-4 uppercase text-xs md:text-sm">Beyond Transportation</h4>
            <h2 className="text-3xl md:text-6xl font-heading font-bold uppercase tracking-tighter leading-tight">
              Ancillary Supply Chain Infrastructure
            </h2>
          </div>

          <div className="flex flex-col gap-16 md:gap-32">
            {extraServices.map((service, index) => (
              <div 
                key={index} 
                ref={el => scrollRef.current[index] = el}
                className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Image Side */}
                <div className="w-full md:w-1/2 relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#FF5A00] to-[#00D2FF] rounded-[2rem] md:rounded-[3rem] transform translate-x-2 translate-y-2 md:translate-x-4 md:translate-y-4 opacity-50 blur-lg md:blur-xl"></div>
                  <div className="relative w-full h-[35vh] md:h-[50vh] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 group">
                     <div className="absolute inset-0 bg-[#0B0E14] opacity-20 group-hover:opacity-0 transition-opacity duration-700 z-10"></div>
                     <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                  {/* Floating Metric */}
                  <div className="absolute -bottom-6 -left-2 md:-bottom-8 md:-left-8 bg-white text-[#0B0E14] p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl z-20 border border-gray-100 flex items-center gap-3 md:gap-4 scale-90 md:scale-100 origin-bottom-left">
                     <div className={`p-3 md:p-4 rounded-xl ${index % 2 !== 0 ? 'bg-[#00D2FF]/20 text-[#00D2FF]' : 'bg-[#FF5A00]/20 text-[#FF5A00]'}`}>
                       <service.icon size={24} className="md:w-8 md:h-8" />
                     </div>
                     <div>
                       <div className="font-heading font-black text-xl md:text-2xl uppercase">{service.title.split(' ')[0]}</div>
                       <div className="text-[10px] md:text-xs font-body text-gray-500 font-bold tracking-widest uppercase">Verified System</div>
                     </div>
                  </div>
                </div>

                {/* Text Side */}
                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                  <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                    <span className="w-12 md:w-16 h-px bg-white/20"></span>
                    <span className="font-heading font-bold text-transparent text-border text-2xl md:text-3xl opacity-50">0{index + 4}</span>
                  </div>
                  <h3 className="text-3xl lg:text-5xl font-heading font-bold uppercase mb-4 md:mb-8 leading-tight">
                    {service.title}
                  </h3>
                  <p className="font-body text-gray-400 text-lg md:text-xl leading-relaxed border-l-2 border-[#00D2FF] pl-4 md:pl-6">
                    {service.desc}
                  </p>
                  
                  <button className="mt-8 md:mt-10 flex items-center gap-2 font-heading font-bold uppercase tracking-widest text-[#FF5A00] hover:text-white transition-colors group text-sm md:text-base">
                    Explore Details <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default ServicesPage;
