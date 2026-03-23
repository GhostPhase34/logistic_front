import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Network, TrendingUp, Anchor } from 'lucide-react';

const AboutPage = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const scrollSectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      
      // Hero Parallax & Fade
      gsap.fromTo(textRef.current.children, 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power4.out', delay: 0.2 }
      );

      gsap.to('.hero-bg', {
        y: '20%',
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Sticky side panel logic
      const panels = gsap.utils.toArray('.scroll-panel');
      panels.forEach((panel) => {
        gsap.fromTo(panel, 
          { opacity: 0.2, x: 50 },
          { 
            opacity: 1, 
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: panel,
              start: 'top 60%',
              end: 'top 20%',
              scrub: true,
            }
          }
        );
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#0B0E14] text-[#F4F6F9] min-h-screen">
      
      {/* Editorial Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-end pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2670&auto=format&fit=crop" 
            alt="Cargo containers looking up" 
            className="w-full h-full object-cover hero-bg opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/50 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10" ref={textRef}>
          <p className="text-[#FF5A00] font-heading font-bold tracking-[0.3em] uppercase mb-4 pl-2 border-l-4 border-[#00D2FF]">
            Behind The Supply Chain
          </p>
          <h1 className="text-7xl md:text-[9rem] font-heading font-black leading-[0.85] tracking-tighter uppercase">
            Built To <br />
            <span className="text-transparent text-border">Move The</span> <br />
            World.
          </h1>
        </div>
      </section>

      {/* Asymmetrical Content Grid */}
      <section className="py-24 container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl font-heading font-black uppercase text-white leading-tight">
              We don't just move boxes.<br />
              <span className="text-gray-500">We engineer momentum.</span>
            </h2>
          </div>
          <div className="lg:col-span-1"></div>
          <div className="lg:col-span-7 prose prose-invert prose-lg max-w-none font-body text-gray-400">
            <p>
              The logistics industry is notoriously fragmented—relying on outdated spreadsheets, fragmented brokerages, and opaque tracking systems. When OmniRoute was founded, we threw out the decades-old playbook. 
            </p>
            <p>
              Our infrastructure is engineered exactly like high-frequency trading platforms: designed for zero latency, total transparency, and automated risk mitigation. Whether it's a massive freight shipment across the Pacific or a time-critical medical delivery over land, our intelligent network anticipates bottlenecks before they happen.
            </p>
          </div>
        </div>
      </section>

      {/* Full Width Image Breakout */}
      <section className="py-12">
        <div className="w-full h-[60vh] relative">
          <img 
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop" 
            alt="Operations Control Room" 
            className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 hover:grayscale-0"
          />
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <div className="glass-card px-8 md:px-12 py-6 md:py-8 rounded-3xl md:rounded-full border border-white/20 backdrop-blur-xl flex flex-col md:flex-row gap-6 md:gap-12 items-center bg-black/40">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-heading font-bold text-[#FF5A00] mb-1">99.9%</div>
                <div className="text-[10px] md:text-xs tracking-widest uppercase font-bold text-white">On-Time Delivery</div>
              </div>
              <div className="w-24 md:w-px h-px md:h-16 bg-white/20"></div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-heading font-bold text-[#00D2FF] mb-1">$4B+</div>
                <div className="text-[10px] md:text-xs tracking-widest uppercase font-bold text-white">Cargo Managed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Scroll "Our Edge" Section */}
      <section ref={scrollSectionRef} className="py-32 relative container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row gap-16 relative items-start">
          
          {/* Sticky Left Pillar */}
          <div className="md:w-1/3 md:sticky top-32">
            <h3 className="text-[#FF5A00] text-sm uppercase tracking-[0.2em] font-bold mb-4">Our Architecture</h3>
            <h2 className="text-5xl font-heading font-black uppercase tracking-tight text-white mb-6">
              The Protocol
            </h2>
            <p className="text-gray-400 font-body">
              How we've systematically eliminated the friction of global trade through code and heavy iron.
            </p>
          </div>

          {/* Scrolling Right Panels */}
          <div className="md:w-2/3 flex flex-col gap-24">
            
            <div className="scroll-panel border-l border-white/10 pl-8 relative">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#0B0E14] border-2 border-[#00D2FF] flex items-center justify-center">
                <Network size={12} className="text-[#00D2FF]" />
              </div>
              <h4 className="text-3xl font-heading font-bold text-white mb-4">Neural Routing Network</h4>
              <p className="text-gray-400 font-body text-lg">
                Instead of static point-A-to-point-B maps, our routing algorithms ingest weather patterns, port congestion reports, and regional geodata natively. If a vessel is delayed in transit, the system autonomously calculates and reserves intermodal bypasses.
              </p>
            </div>

            <div className="scroll-panel border-l border-white/10 pl-8 relative">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#0B0E14] border-2 border-[#FF5A00] flex items-center justify-center">
                <Anchor size={12} className="text-[#FF5A00]" />
              </div>
              <h4 className="text-3xl font-heading font-bold text-white mb-4">Deep Customs Integration</h4>
              <p className="text-gray-400 font-body text-lg">
                Paperwork slows down supply chains more than physical distance. We have established direct API integrations with over 40 global customs frameworks, ensuring pre-clearance and automated compliance checks before a container even touches the dock.
              </p>
            </div>

            <div className="scroll-panel border-l border-white/10 pl-8 relative">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#0B0E14] border-2 border-green-500 flex items-center justify-center">
                <TrendingUp size={12} className="text-green-500" />
              </div>
              <h4 className="text-3xl font-heading font-bold text-white mb-4">Hyper-Scaling Capacity</h4>
              <p className="text-gray-400 font-body text-lg">
                OmniRoute maintains a robust buffer fleet and on-demand warehouse nodes globally. During peak shipping seasons or global disruptions, our clients experience virtually no capacity shortages or bottleneck pricing surges.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
