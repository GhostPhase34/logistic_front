import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, FileCheck2, Route, PackageCheck, Plus, X } from 'lucide-react';

const steps = [
  { 
    num: '01',
    icon: Quote, 
    title: 'Instant Cost Analytics', 
    desc: 'Input origin, destination, and dimensions into our AI interface. Our system cross-references live carrier data across hundreds of vessels and trucks instantly to guarantee the lowest market rate without hidden surcharges.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop'
  },
  { 
    num: '02',
    icon: FileCheck2, 
    title: 'Automated Compliance', 
    desc: 'We auto-generate customs documentation via API integrations with local governments. This ensures pre-clearance logic is fulfilled before a container ever leaves the yard.',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2670&auto=format&fit=crop'
  },
  { 
    num: '03',
    icon: Route, 
    title: 'Live Global Tracking', 
    desc: 'Watch your cargo move in real time. We utilize IoT beacons attached to the containers syncing via satellite to project an exact vector of your shipment directly into your dashboard.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop'
  },
  { 
    num: '04',
    icon: PackageCheck, 
    title: 'Final Mile Delivery', 
    desc: 'Our expansive land-based fleet takes over immediately at the port. You receive cryptographically secure digital proof-of-delivery the second your goods touch down.',
    img: 'https://images.unsplash.com/photo-1541889811986-5384210d7a64?q=80&w=2668&auto=format&fit=crop'
  }
];

const faqs = [
  { q: 'How exactly does real-time tracking work across oceans?', a: 'Every shipping container processed through OmniRoute is fitted with a proprietary, solar-powered IoT module that pings localized GPS metrics directly to low-earth orbit satellites. This eliminates the standard 24-48 hour "dark periods" found in legacy ocean freight.' },
  { q: 'Can your customs API integrate with our internal ERP?', a: 'Yes. We offer fully functional REST and GraphQL endpoints that hook directly into SAP, Oracle, and most modern proprietary stack solutions to pull and push necessary compliance records completely autonomously.' },
  { q: 'What happens in the event of port strikes or severe weather disruptions?', a: 'Our predictive Neural Routing Network constantly runs "what-if" scenarios. If it determines a >80% chance of extreme delay at the destination port, it automatically re-routes vessels to the most efficient alternate port and dispatches trucking relays immediately.' },
  { q: 'Is digital proof-of-delivery legally binding?', a: 'Yes. Our e-BOLs (electronic Bills of Lading) are cryptographically hashed and stored on a ledger, fundamentally satisfying compliance requirements in the US, EU, and major Asian trade routes.' },
];

const HowItWorksPage = () => {
  const horizontalContainerRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Horizontal Scroll Animation
      const sections = gsap.utils.toArray('.horizontal-panel');
      
      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: scrollWrapperRef.current,
          pin: true,
          scrub: 1,
          snap: {
            snapTo: 1 / (sections.length - 1),
            duration: { min: 0.2, max: 0.8 },
            ease: "power2.inOut"
          },
          // Adjust end value to control scroll speed. The larger the number, the slower the scroll.
          end: () => "+=" + horizontalContainerRef.current.offsetWidth
        }
      });
      
      // Animate Hero text on mount
      gsap.fromTo(".page-title span", 
        { y: 150, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power4.out', delay: 0.2 }
      );

    }, scrollWrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#0B0E14] text-[#F4F6F9] min-h-screen overflow-hidden">
      
      {/* Immersive Intro */}
      <section className="min-h-[80vh] flex flex-col justify-end pt-40 pb-24 px-6 lg:px-12 container mx-auto">
        <p className="text-[#00D2FF] uppercase tracking-[0.3em] font-heading font-bold mb-6 flex items-center gap-4">
          <span className="w-12 h-px bg-[#00D2FF]"></span> Protocol Mechanics
        </p>
        <h1 className="page-title text-5xl md:text-8xl lg:text-[9rem] font-heading font-black leading-[0.8] tracking-tighter uppercase flex flex-col overflow-hidden mb-12 pb-4">
          <span>Architecting</span>
          <span className="text-transparent text-border">The Future</span>
          <span className="text-[#FF5A00]">Of Trade.</span>
        </h1>
        <p className="font-body text-gray-400 text-lg md:text-2xl max-w-3xl ml-auto text-right border-r-4 border-[#FF5A00] pr-6">
          Scroll down to initiate the lateral timeline and discover exactly how our proprietary nodes optimize every millimeter of your supply chain.
        </p>
      </section>

      {/* GSAP Horizontal Scroll Pipeline */}
      <div ref={scrollWrapperRef} className="h-screen bg-[#111620] relative border-y border-white/5">
         
         <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00D2FF]/50 to-transparent -translate-y-1/2 z-0 hidden md:block"></div>

         <div ref={horizontalContainerRef} className="h-full flex w-[400vw] text-white">
           {steps.map((step, idx) => (
             <div key={idx} className="horizontal-panel w-screen h-full flex flex-col md:flex-row items-center justify-center p-6 lg:p-24 relative z-10">
               
               {/* Left Content */}
               <div className="w-full md:w-1/2 p-4 lg:p-12 mb-4 md:mb-0 flex flex-col justify-center">
                 <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-4 md:mb-8 mt-12 md:mt-0">
                    <div className="text-[4rem] md:text-[6rem] lg:text-[10rem] font-heading font-black text-transparent text-border leading-none opacity-50">
                      {step.num}
                    </div>
                    <div className="hidden md:flex w-16 h-16 rounded-full bg-[#0B0E14] border border-[#FF5A00] items-center justify-center shadow-[0_0_30px_rgba(255,90,0,0.2)]">
                      <step.icon size={32} className="text-[#FF5A00]" />
                    </div>
                 </div>
                 
                 <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold uppercase mb-2 md:mb-6">{step.title}</h2>
                 <p className="font-body text-gray-400 text-sm md:text-lg lg:text-xl leading-relaxed max-w-lg">
                   {step.desc}
                 </p>
               </div>

               {/* Right Image Mask */}
               <div className="w-full md:w-1/2 h-[35vh] md:h-[70vh] flex items-center justify-center p-4">
                 <div className="w-full h-full relative overflow-hidden rounded-[2rem] md:rounded-[3rem] border border-white/10 group">
                    <div className="absolute inset-0 bg-[#0B0E14] opacity-20 group-hover:opacity-0 transition-opacity duration-700 z-10"></div>
                    <img 
                      src={step.img} 
                      alt={step.title} 
                      className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 ease-out"
                    />
                 </div>
               </div>

             </div>
           ))}
         </div>
      </div>

      {/* Dense Engineering FAQ Section */}
      <section className="py-32 container mx-auto px-6 lg:px-12 max-w-5xl">
        <div className="text-left mb-20 border-l-4 border-[#00D2FF] pl-6 block md:flex justify-between items-end">
           <div>
             <h2 className="text-5xl md:text-6xl font-heading font-black uppercase text-white leading-tight mb-2">Technical</h2>
             <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase text-[#00D2FF] leading-tight">Specifications</h2>
           </div>
           <p className="font-body text-gray-500 max-w-md mt-6 md:mt-0 text-sm md:text-base">
             Deep dives into the protocols, APIs, and hardware that isolate OmniRoute from legacy freight forwarding organizations.
           </p>
        </div>

        <div className="flex flex-col gap-6">
          {faqs.map((faq, i) => (
             <div 
               key={i} 
               onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
               className={`border border-white/5 p-8 rounded-3xl cursor-pointer transition-all duration-500 overflow-hidden relative ${openFaq === i ? 'bg-white/5 shadow-2xl scale-[1.02]' : 'bg-[#111620] hover:border-[#FF5A00]/50'}`}
             >
               {/* Accent Line */}
               {openFaq === i && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF5A00]"></div>}

               <div className="flex justify-between items-center z-10 relative">
                 <h3 className={`font-heading font-bold text-xl md:text-2xl transition-colors pr-8 ${openFaq === i ? 'text-white' : 'text-gray-300'}`}>
                   {faq.q}
                 </h3>
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 ${openFaq === i ? 'bg-[#FF5A00] text-white' : 'bg-white/5 text-gray-400'}`}>
                   {openFaq === i ? <X size={20} /> : <Plus size={20} />}
                 </div>
               </div>
               
               <div className={`grid transition-all duration-500 ease-in-out ${openFaq === i ? 'grid-rows-[1fr] mt-6 opacity-100' : 'grid-rows-[0fr] mt-0 opacity-0'}`}>
                 <div className="overflow-hidden">
                   <p className="text-gray-400 font-body text-lg leading-relaxed">{faq.a}</p>
                 </div>
               </div>

             </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default HowItWorksPage;
