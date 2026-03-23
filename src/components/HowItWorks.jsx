import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, PackageCheck, Route, FileCheck2 } from 'lucide-react';

const steps = [
  { icon: Quote, title: 'Get a Quote', desc: 'Input your cargo details for an instant transparent estimate.' },
  { icon: FileCheck2, title: 'Book Shipment', desc: 'Secure your transport slot with flexible options.' },
  { icon: Route, title: 'Track Real-Time', desc: 'Monitor your cargo via GPS and blockchain logs.' },
  { icon: PackageCheck, title: 'Safe Delivery', desc: 'Guaranteed drop-off with digital proof of delivery.' }
];

const HowItWorks = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const stepsRefs = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          end: 'bottom 80%',
          scrub: 1, // Tie animation to scroll progress
        }
      });

      // Animate the connecting line
      tl.fromTo(lineRef.current, 
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, ease: 'none', duration: 1 }
      );

      // Fade in each step sequentially synchronized with the line
      stepsRefs.current.forEach((step, i) => {
        gsap.fromTo(step,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          { 
            opacity: 1, x: 0, 
            duration: 0.5, 
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="how" className="py-32 bg-[#0B0E14] text-white relative">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h4 className="text-[#FF5A00] tracking-widest font-heading font-black mb-2 uppercase text-sm">Simplifying Logistics</h4>
          <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tighter">
            How OmniRoute Works
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical connecting line */}
          <div ref={lineRef} className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#FF5A00] via-[#00D2FF] to-transparent hidden md:block"></div>

          <div className="flex flex-col gap-16 md:gap-24 relative">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                ref={el => stepsRefs.current[idx] = el}
                className={`flex flex-col md:flex-row items-center justify-between gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`w-full md:w-5/12 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-center`}>
                  <h3 className="text-2xl font-heading font-bold mb-3">0{idx + 1}. {step.title}</h3>
                  <p className="text-gray-400 font-body text-sm">{step.desc}</p>
                </div>
                
                {/* Center Node */}
                <div className="w-16 h-16 rounded-full bg-[#111620] border-2 border-[#FF5A00] flex items-center justify-center relative z-20 shadow-[0_0_20px_rgba(255,90,0,0.3)]">
                  <step.icon className="text-[#00D2FF]" size={28} />
                </div>
                
                <div className="w-full md:w-5/12 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
