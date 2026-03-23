import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'David Carter',
    role: 'Supply Chain Dir, AutoCorp',
    content: 'OmniRoute has radically revolutionized our global parts distribution. Their transparency, customs API integrations, and tracking have cut our assembly line delays by over 40% in just two quarters.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop',
    colSpan: 'md:col-span-2',
    bg: 'bg-gradient-to-br from-[#111620] to-[#0a0d13]'
  },
  {
    name: 'Sarah Lin',
    role: 'CEO, eCommerce Plus',
    content: 'We scale globally with absolute ease knowing OmniRoute handles our entire fulfillment logic. Fast, reliable, and incredibly secure.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
    bg: 'bg-[#0B0E14]'
  },
  {
    name: 'Kofi Mensah',
    role: 'Operations Lead, Accra Exports',
    content: 'Their automated customs expertise and advanced sea freight tracking solutions enabled us to break into strict European markets flawlessly.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
    bg: 'bg-[#0B0E14]'
  },
  {
    name: 'Elena Rostova',
    role: 'VP Logistics, BioPharma Ltd',
    content: 'For life-saving pharmaceuticals, cold-chain integrity is non-negotiable. OmniRoute is the only partner we trust with zero-fault tolerances.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop',
    colSpan: 'md:col-span-2 md:row-start-2',
    bg: 'bg-gradient-to-tr from-[#FF5A00]/10 to-[#111620]'
  }
];

const Testimonials = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Background Glow Parallax
      gsap.to('.test-glow', {
        yPercent: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Staggered Card Entrance
      gsap.fromTo(cardsRef.current, 
        {
          y: 100,
          opacity: 0,
          rotationX: 10,
          transformOrigin: "50% 100%",
        },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%', // start when section is slightly closer to viewport
          },
          y: 0,
          opacity: 1,
          rotationX: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out'
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#0B0E14] text-white relative overflow-hidden z-10">
      
      {/* Immersive Background Elements */}
      <div className="absolute top-0 right-0 z-0 test-glow opacity-30 select-none pointer-events-none mix-blend-screen">
        <div className="w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full bg-[radial-gradient(circle,_rgba(0,210,255,0.15)_0%,_transparent_70%)] blur-3xl translate-x-1/3 -translate-y-1/3"></div>
      </div>
      <Quote size={400} className="absolute -left-20 top-20 text-white/[0.02] z-0 -rotate-12 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h4 className="text-[#00D2FF] tracking-[0.2em] font-heading font-black mb-4 uppercase text-sm flex items-center gap-4">
              <span className="w-8 h-px bg-[#00D2FF]"></span> Proof of Concept
            </h4>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black mb-2 uppercase tracking-tighter leading-[0.9]">
              Trusted By Global <br />
              <span className="text-transparent text-border">Enterprises.</span>
            </h2>
          </div>
          <div className="max-w-xs text-gray-400 font-body text-sm md:text-base border-l border-white/10 pl-6">
            We move billions in cargo annually. Our partners rely on us for zero-fault execution when the stakes are highest.
          </div>
        </div>

        {/* Asymmetrical "Bento" Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div 
              key={idx} 
              ref={el => cardsRef.current[idx] = el}
              className={`p-8 md:p-10 rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 shadow-2xl flex flex-col justify-between group ${test.colSpan} ${test.bg}`}
            >
              <div>
                <div className="flex text-[#FF5A00] mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className={`font-body text-gray-300 leading-relaxed mb-12 ${test.colSpan === 'md:col-span-2' ? 'text-xl md:text-3xl font-light' : 'text-lg italic'}`}>
                  "{test.content}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <img 
                  src={test.img} 
                  alt={test.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#00D2FF]/30 group-hover:border-[#00D2FF] transition-colors"
                />
                <div>
                  <h4 className="font-heading font-bold text-white text-lg tracking-wide uppercase">{test.name}</h4>
                  <p className="text-xs md:text-sm font-body text-gray-500 font-bold tracking-widest uppercase mt-1">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
