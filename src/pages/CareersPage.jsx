import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code, Cpu, Globe, MapPin, Zap } from 'lucide-react';

const coreValues = [
  { icon: Code, title: 'Code The Core', desc: 'Build the autonomous algorithms moving billions in global freight daily.' },
  { icon: Globe, title: 'Global Scale', desc: 'Every commit you push impacts hyper-local delivery grids across 450+ port cities.' },
  { icon: Zap, title: 'Velocity', desc: 'We move fast. Zero red tape, high autonomy, and massive technical challenges.' },
];

const openPositions = [
  { department: 'Engineering', title: 'Sr. AI Route Optimization Engineer', location: 'New York, Hybrid', type: 'Full-Time' },
  { department: 'Operations', title: 'Global Supply Chain Director', location: 'London, Remote', type: 'Full-Time' },
  { department: 'Engineering', title: 'Lead Robotics Systems Architect', location: 'Berlin, On-Site', type: 'Full-Time' },
  { department: 'Product', title: 'Principal Product Manager, Freight', location: 'Singapore, Hybrid', type: 'Full-Time' },
  { department: 'Design', title: 'Senior UX Interface Designer (Internal Tools)', location: 'Remote', type: 'Full-Time' },
];

const CareersPage = () => {
  const containerRef = useRef(null);
  const heroTextRef = useRef(null);
  const jobsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Hero Entrance
      gsap.fromTo(heroTextRef.current.children, 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power4.out", delay: 0.2 }
      );

      // Job listings stagger
      gsap.fromTo(jobsRef.current, 
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: {
            trigger: "#open-roles",
            start: "top 75%"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-24 bg-[#0B0E14] min-h-screen text-white overflow-hidden">
      
      {/* Editorial Hero */}
      <section className="container mx-auto px-6 lg:px-12 relative min-h-[60vh] flex flex-col items-center justify-center text-center">
        {/* Background Image Mask */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-[3rem] border border-white/10 opacity-60">
           <img 
             src="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=2670&auto=format&fit=crop" 
             alt="Engineers working" 
             className="w-full h-full object-cover mix-blend-overlay grayscale opacity-30 blur-sm"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/80 to-transparent"></div>
        </div>

        <div ref={heroTextRef} className="relative z-10 py-16">
          <p className="text-[#00D2FF] tracking-[0.3em] font-heading font-black mb-6 uppercase text-sm md:text-base selection:bg-[#FF5A00]">
            Join The OmniRoute Fleet
          </p>
          <h1 className="text-5xl md:text-[6rem] lg:text-[8rem] font-heading font-black tracking-tighter uppercase mb-8 leading-[0.9]">
            Architect The <br />
            <span className="text-transparent text-border">Impossible.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-body font-light">
            We don't just ship boxes. We are building the nervous system for global trade. Join a team of elite engineers, operators, and designers re-engineering supply chain velocity.
          </p>
          <div className="mt-12">
            <a href="#open-roles" className="inline-block bg-[#FF5A00] text-white px-10 py-5 rounded-full font-heading font-black tracking-widest uppercase hover:bg-white hover:text-[#0B0E14] transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(255,90,0,0.3)] border border-[#FF5A00]/50">
              View Open Roles
            </a>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => (
            <div key={idx} className="glass-card p-10 rounded-[2rem] border border-white/5 bg-[#111620] hover:border-[#00D2FF]/30 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-[#00D2FF]/10 flex items-center justify-center mb-8 group-hover:bg-[#00D2FF]/20 transition-colors text-[#00D2FF]">
                <val.icon size={28} />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-4 uppercase">{val.title}</h3>
              <p className="font-body text-gray-400 leading-relaxed text-lg">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Roles Table */}
      <section id="open-roles" className="py-24 relative z-10">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tight">Active Operations</h2>
              <p className="text-gray-400 font-body text-lg mt-2">Discover your next massive challenge below.</p>
            </div>
            <div className="font-heading font-bold uppercase tracking-widest text-[#FF5A00] text-sm">
              {openPositions.length} Openings
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {openPositions.map((job, idx) => (
              <div 
                key={idx}
                ref={el => jobsRef.current[idx] = el}
                className="group relative bg-[#111620]/50 hover:bg-[#111620] border border-white/5 hover:border-white/20 p-6 md:p-8 rounded-[2rem] cursor-pointer transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center overflow-hidden"
              >
                {/* Neon Hover Edge */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF5A00] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>

                <div className="mb-4 md:mb-0">
                  <span className="text-xs font-heading font-black tracking-widest uppercase text-[#00D2FF] mb-2 block">{job.department}</span>
                  <h3 className="text-2xl font-heading font-bold text-white group-hover:text-[#FF5A00] transition-colors mb-2">{job.title}</h3>
                  <div className="flex items-center gap-4 text-gray-500 font-body text-sm font-semibold">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="uppercase tracking-wider">{job.type}</span>
                  </div>
                </div>

                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#FF5A00] group-hover:border-[#FF5A00] text-white transition-all transform group-hover:scale-110 ml-auto md:ml-0 mt-4 md:mt-0">
                  <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center border-t border-white/10 pt-16">
            <p className="text-gray-400 font-body text-lg mb-6">Don't see a role that fits your exact profile?</p>
            <a href="mailto:talent@omniroute.com" className="font-heading font-bold text-[#00D2FF] hover:text-white uppercase tracking-widest transition-colors">
              Submit Open Application →
            </a>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default CareersPage;
