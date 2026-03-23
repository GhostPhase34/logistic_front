import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const serviceData = {
  'ocean-freight': {
    title: 'Ocean Freight Operations',
    tagline: 'Global Maritime Logistics',
    img: '/images/ocean_freight.png',
    desc: 'Our strategic maritime operations handle high-volume, global container shipping with absolute precision. We interface directly with over 450 deep-water ports worldwide.',
    features: ['FCL & LCL Shipping Options', 'Port-to-Port GPS Tracking', 'Customs Pre-Clearance', 'Temperature-Controlled Reefers']
  },
  'air-cargo': {
    title: 'Air Cargo Transport',
    tagline: 'Velocity Express Aviation',
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2674&auto=format&fit=crop',
    desc: 'For time-critical logistics, OmniRoute operates a dedicated fleet of cargo aircraft and tarmac courier routines designed to move extreme priority shipments immediately.',
    features: ['Next-Flight-Out (NFO) Service', 'Charter Flight Integration', 'High-Value Asset Protection', '24/7 Ground Support Teams']
  },
  'land-transport': {
    title: 'Land Transport Fleet',
    tagline: 'Autonomous & Hybrid Trucking',
    img: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2675&auto=format&fit=crop',
    desc: 'Connecting maritime and aviation hubs via a sprawling network of hybrid and fully autonomous transport trucks, ensuring last-mile delivery is entirely frictionless.',
    features: ['Real-Time Route Optimization', 'Cross-Border Operations', 'Heavy Haul / Out-of-Gauge', 'Electric & Zero-Emission Options']
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const data = serviceData[serviceId] || serviceData['ocean-freight'];

  useEffect(() => {
    // Basic GSAP reveal
    gsap.fromTo('.sd-anim', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power4.out" }
    );
  }, [serviceId]);

  return (
    <div className="pt-32 pb-24 bg-[#0B0E14] min-h-screen text-white">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        <Link to="/services" className="inline-flex items-center gap-2 text-[#00D2FF] hover:text-white font-heading font-bold uppercase tracking-widest text-sm mb-12 transition-colors sd-anim">
          <ArrowLeft size={16} /> Back to Services
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="w-full lg:w-1/2">
            <h4 className="text-[#FF5A00] font-heading font-black uppercase tracking-[0.2em] mb-4 text-sm sd-anim">{data.tagline}</h4>
            <h1 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter mb-8 leading-[0.9] sd-anim">{data.title}</h1>
            <p className="font-body text-gray-400 text-lg md:text-xl leading-relaxed mb-12 border-l-2 border-white/20 pl-6 sd-anim">
              {data.desc}
            </p>
            
            <div className="space-y-4 sd-anim">
              <h3 className="font-heading font-bold text-2xl uppercase mb-6 text-white border-b border-white/10 pb-4">Key Capabilities</h3>
              {data.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-4 text-gray-300">
                  <CheckCircle2 className="text-[#00D2FF]" size={20} />
                  <span className="font-body text-lg">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-16 sd-anim">
              <Link to="/quote" className="bg-white text-[#0B0E14] px-10 py-5 rounded-full font-heading font-black uppercase tracking-widest hover:bg-[#FF5A00] hover:text-white transition-colors">
                Request Capacity
              </Link>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 relative sd-anim">
            {/* Structural Graphic Element */}
            <div className="absolute -inset-4 border border-white/10 rounded-[3rem] -rotate-3 transition-transform hover:rotate-0 duration-500 z-0"></div>
            
            <div className="relative z-10 w-full h-[50vh] md:h-[70vh] rounded-[2.5rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl shadow-[#FF5A00]/10">
              <img src={data.img} alt={data.title} className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000 ease-out" />
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ServiceDetail;
