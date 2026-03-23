import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      {/* Mega CTA Section */}
      <section className="bg-[#FF5A00] text-white py-32 px-6 lg:px-12 rounded-t-[3rem] -mt-12 relative z-20 overflow-hidden group">
        
        {/* Dynamic Background Image layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/port_bg.png" 
            alt="Futuristic Logistics Port" 
            className="w-full h-full object-cover grayscale mix-blend-multiply opacity-50 group-hover:scale-110 transition-transform duration-[3s] ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/40 to-transparent"></div>
        </div>

        {/* Floating Geometric Elements */}
        <div className="absolute top-0 right-10 w-px h-full bg-white/20 hidden md:block"></div>
        <div className="absolute top-0 left-10 w-px h-full bg-white/20 hidden md:block"></div>

        <div className="container mx-auto flex flex-col items-center justify-center text-center relative z-10">
          <p className="text-[#0B0E14] font-heading font-bold uppercase tracking-[0.3em] mb-6 border border-[#0B0E14]/20 px-4 py-2 rounded-full text-sm">
            End-to-End Solutions
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-[8rem] font-heading font-black uppercase tracking-tighter mb-8 text-white leading-[0.9] flex flex-col drop-shadow-2xl">
            <span className="text-[#0B0E14]">Ready To Move</span> 
            <span>Your Cargo?</span>
          </h2>
          <p className="font-body text-xl md:text-2xl font-medium max-w-2xl text-white/90 mb-12 drop-shadow-md">
            Instantly calculate costs, verify routes, and execute shipments with our autonomous global network.
          </p>
          
          <Link to="/quote" className="bg-[#0B0E14] text-white px-10 md:px-14 py-5 md:py-6 rounded-full font-heading font-black text-xl md:text-2xl hover:bg-white hover:text-[#0B0E14] transition-all transform hover:scale-105 hover:-translate-y-2 flex items-center gap-4 group/btn shadow-[0_20px_50px_rgba(11,14,20,0.5)] border border-white/10">
            Initiate Shipment 
            <div className="bg-white/10 p-2 rounded-full group-hover/btn:bg-[#0B0E14]/10 transition-colors">
              <ArrowUpRight className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" size={28} />
            </div>
          </Link>
        </div>
      </section>

      <footer className="bg-[#0B0E14] text-gray-400 pt-32 pb-6 px-6 lg:px-12 -mt-16 font-body text-sm relative z-10 overflow-hidden border-t border-white/10">
        
        {/* Subtle grid background for the footer */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-5" 
             style={{ backgroundImage: 'radial-gradient(circle at 10px 10px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 lg:mb-32">
            
            {/* Brand Intro Column */}
            <div className="lg:col-span-5 pr-0 lg:pr-12">
              <Link to="/" className="flex items-center gap-3 mb-8 cursor-pointer group w-fit">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF5A00] to-[#FF8C00] flex items-center justify-center shadow-[0_0_20px_rgba(255,90,0,0.4)] transition-transform group-hover:rotate-12">
                  <span className="font-heading font-black text-xl text-white">O</span>
                </div>
                <span className="font-heading font-black text-3xl tracking-widest text-white uppercase group-hover:text-[#00D2FF] transition-colors">OmniRoute</span>
              </Link>
              <p className="mb-8 max-w-sm text-gray-400 leading-relaxed font-body text-base">
                Architecting intelligent global logistics. We bridge continents with zero-fault precision, tech-driven tracking, and uncompromising hybrid-fleet speed.
              </p>
              
              <div className="flex gap-4">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FF5A00] hover:border-[#FF5A00] hover:text-white transition-all hover:-translate-y-1"><Linkedin size={18} /></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#00D2FF] hover:border-[#00D2FF] hover:text-white transition-all hover:-translate-y-1 text-gray-400"><Twitter size={18} /></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FF5A00] hover:border-[#FF5A00] hover:text-white transition-all hover:-translate-y-1"><Instagram size={18} /></a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:border-white hover:text-[#0B0E14] transition-all hover:-translate-y-1"><Facebook size={18} /></a>
              </div>
            </div>

            {/* Links Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 w-full border-t border-white/10 pt-12 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-12">
              <div>
                <h4 className="flex items-center gap-2 text-white font-heading font-black uppercase tracking-widest mb-8 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#00D2FF] animate-pulse"></span> Services
                </h4>
                <ul className="space-y-4 font-heading font-bold uppercase text-xs tracking-wider">
                  <li><Link to="/services" className="hover:text-[#00D2FF] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#00D2FF] transition-all group-hover:w-4"></span>Ocean Freight</Link></li>
                  <li><Link to="/services" className="hover:text-[#00D2FF] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#00D2FF] transition-all group-hover:w-4"></span>Air Cargo Transport</Link></li>
                  <li><Link to="/services" className="hover:text-[#00D2FF] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#00D2FF] transition-all group-hover:w-4"></span>Road Delivery</Link></li>
                  <li><Link to="/services" className="hover:text-[#00D2FF] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#00D2FF] transition-all group-hover:w-4"></span>Customs Clearance</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-white font-heading font-black uppercase tracking-widest mb-8 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A00] animate-pulse"></span> Company
                </h4>
                <ul className="space-y-4 font-heading font-bold uppercase text-xs tracking-wider">
                  <li><Link to="/about" className="hover:text-[#FF5A00] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#FF5A00] transition-all group-hover:w-4"></span>About Us</Link></li>
                  <li><Link to="/about" className="hover:text-[#FF5A00] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#FF5A00] transition-all group-hover:w-4"></span>Global Network</Link></li>
                  <li><Link to="/careers" className="hover:text-[#FF5A00] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#FF5A00] transition-all group-hover:w-4"></span>Careers Archive</Link></li>
                  <li><Link to="/about" className="hover:text-[#FF5A00] transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-[#FF5A00] transition-all group-hover:w-4"></span>Sustainability</Link></li>
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1 border-t md:border-t-0 pt-8 md:pt-0 border-white/10">
                <h4 className="flex items-center gap-2 text-white font-heading font-black uppercase tracking-widest mb-8 text-sm">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span> Headquarters
                </h4>
                <ul className="space-y-4 text-gray-400 font-body text-sm leading-relaxed">
                  <li className="flex flex-col">
                    <span className="font-heading font-bold text-white uppercase tracking-widest text-xs mb-1">Global Hub</span>
                    1 World Trade Center,<br />New York, NY 10007, USA
                  </li>
                  <li className="flex flex-col mt-4">
                    <span className="font-heading font-bold text-white uppercase tracking-widest text-xs mb-1">Direct Line</span>
                    <a href="tel:1-800-OMNI-ROUTE" className="hover:text-[#10B981] transition-colors">1-800-OMNI-ROUTE</a>
                  </li>
                  <li><a href="mailto:operations@omniroute.com" className="hover:text-[#10B981] transition-colors block">operations@omniroute.com</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Massive Brand Watermark */}
          <div className="w-full text-center overflow-hidden border-b border-white/5 pb-8 mb-8">
             <h1 className="text-[17vw] leading-[0.7] font-heading font-black uppercase tracking-tighter text-transparent disabled-click" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.05)' }}>
               OMNIROUTE
             </h1>
          </div>
          
          {/* Bottom Copyright Strip */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] sm:text-xs font-heading tracking-widest uppercase text-gray-500">
            <p className="order-2 md:order-1">© {new Date().getFullYear()} OMNIROUTE LOGISTICS CORP. ALL RIGHTS RESERVED WORLDWIDE.</p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8 order-1 md:order-2">
              <Link to="/legal" className="hover:text-white transition-colors border-b border-transparent hover:border-white pb-1">PRIVACY POLICY</Link>
              <Link to="/legal" className="hover:text-white transition-colors border-b border-transparent hover:border-white pb-1">TERMS OF SERVICE</Link>
              <Link to="/legal" className="hover:text-white transition-colors border-b border-transparent hover:border-white pb-1">SITE ARCHITECTURE</Link>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
