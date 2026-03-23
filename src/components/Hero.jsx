import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, PlayCircle, Plane, Ship, Truck } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);
  const ctaRef = useRef(null);
  const floatingCardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(headlineRef.current?.children || [],
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, delay: 0.5 }
      )
        .fromTo(subheadlineRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(ctaRef.current,
          { y: 20, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          '-=0.5'
        )
        .fromTo(floatingCardsRef.current,
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
          '-=0.4'
        );

      // Floating animation for cards
      floatingCardsRef.current.forEach((card, index) => {
        gsap.to(card, {
          y: '-=15',
          duration: 2 + index,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut'
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen pt-24 pb-12 flex flex-col justify-center overflow-hidden bg-[#0B0E14] text-[#F4F6F9]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2670&auto=format&fit=crop"
          alt="Cargo ship at port"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E14] via-transparent to-[#0B0E14]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E14] via-transparent to-transparent opacity-80"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row items-center">
        {/* Left Side Content */}
        <div className="w-full lg:w-2/3 pt-12">
          <h1 ref={headlineRef} className="text-5xl md:text-7xl lg:text-[7rem] font-heading font-black leading-[0.9] tracking-tighter uppercase mb-6 flex flex-col">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Next-Gen</span>
            <span className="text-[#FF5A00]">Logistics</span>
            <span className="text-border">Solutions</span>
          </h1>

          <p ref={subheadlineRef} className="text-sm md:text-xl text-gray-300 max-w-xl font-body font-light mb-10 border-l-4 border-[#00D2FF] pl-4">
            From seamless local deliveries to complex global freight, we move the world's cargo with precision, transparency, and speed.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center lg:mb-8">
            <button className="bg-[#FF5A00] text-white hover:bg-[#FF5A00]/90 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-heading font-bold text-base md:text-lg flex items-center gap-2 transition-all hover:scale-105 group shadow-lg shadow-[#FF5A00]/30 w-full sm:w-auto justify-center">
              Book Shipment <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
            <button className="text-white hover:text-[#00D2FF] px-6 py-3 font-heading font-semibold text-base md:text-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-auto">
              <PlayCircle className="text-[#FF5A00]" /> Watch Video Recap
            </button>
          </div>
        </div>

        {/* Right Side Floating Elements (simulating complex UI) */}
        <div className="w-full lg:w-1/3 mt-16 lg:mt-0 relative hidden lg:block">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-6">
            {[
              { icon: Ship, title: 'Ocean Freight', desc: 'Secure sea transport', color: '#00D2FF' },
              { icon: Plane, title: 'Air Cargo', desc: 'Fastest global reach', color: '#FF5A00' },
              { icon: Truck, title: 'Land Logistics', desc: 'Last-mile delivery', color: '#10B981' },
            ].map((route, idx) => (
              <div
                key={idx}
                ref={el => floatingCardsRef.current[idx] = el}
                className="glass-card p-4 rounded-2xl flex items-center gap-4 w-72 backdrop-blur-xl border border-white/10 hover:border-white/30 transition-colors shadow-2xl"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-[${route.color}]/10 text-[${route.color}]`}>
                  <route.icon size={24} color={route.color} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-lg">{route.title}</h4>
                  <p className="font-body text-xs text-gray-400">{route.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom stats ticker */}
      <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-md border-t border-white/10 py-4 z-10 hidden lg:block">
        <div className="container mx-auto px-6 flex justify-between items-center text-sm font-heading">
          <div className="flex gap-12">
            <div><span className="text-[#FF5A00] font-bold text-xl">450+</span> <span className="text-gray-400 ml-2">Global Ports</span></div>
            <div><span className="text-[#00D2FF] font-bold text-xl">20K+</span> <span className="text-gray-400 ml-2">Shipments Daily</span></div>
            <div><span className="text-[#10B981] font-bold text-xl">99.9%</span> <span className="text-gray-400 ml-2">On-Time Delivery</span></div>
          </div>
          <div className="text-xs tracking-widest uppercase text-gray-500 font-bold">
            Trusted by Amazon, Tesla, & More
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
