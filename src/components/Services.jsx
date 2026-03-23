import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Box, Globe, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsContainerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(headerRef.current.children, 
        { y: 40, opacity: 0 },
        {
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out'
        }
      );

      // Cards stagger reveal
      gsap.fromTo(cardsContainerRef.current.children, 
        { y: 80, opacity: 0 },
        {
          scrollTrigger: {
            trigger: cardsContainerRef.current,
            start: 'top 85%',
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'back.out(1.2)'
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: 'Ocean Freight',
      num: '01',
      img: '/images/ocean_freight.png',
      desc: 'Seamless international container shipping.'
    },
    {
      title: 'Air Cargo',
      num: '02',
      img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2674&auto=format&fit=crop',
      desc: 'Express document & parcel delivery globally.'
    },
    {
      title: 'Land Transport',
      num: '03',
      img: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2675&auto=format&fit=crop',
      desc: 'Efficient local & cross-border trucking.'
    }
  ];

  return (
    <section ref={sectionRef} id="services" className="py-24 bg-[#F4F6F9] text-[#0B0E14] relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h4 className="text-[#FF5A00] uppercase tracking-widest font-heading font-black mb-2 text-sm">Our Capabilities</h4>
            <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tighter text-[#0B0E14]">
              Seamless Solutions <br /> For Efficient Transport
            </h2>
          </div>
          <p className="mt-6 md:mt-0 text-gray-600 max-w-sm font-body border-l-2 border-[#00D2FF] pl-4">
            Custom-tailored logistics networks designed to fit the scale and scope of your business operations globally.
          </p>
        </div>

        <div ref={cardsContainerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <Link key={idx} to={`/services/${svc.title.toLowerCase().replace(' ', '-')}`} className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white shadow-xl hover:shadow-[#FF5A00]/20 transition-all duration-500 hover:-translate-y-2 h-[450px] block">
              <div className="absolute inset-0 bg-[#0B0E14] opacity-20 group-hover:opacity-40 transition-opacity z-10"></div>
              <img src={svc.img} alt={svc.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
              
              <div className="absolute top-6 right-6 z-20 text-white font-heading text-lg bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                {svc.num} / {svc.title.split(' ')[0]}
              </div>

              <div className="absolute bottom-0 left-0 w-full p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-white text-3xl font-heading font-bold mb-2">{svc.title}</h3>
                    <p className="text-gray-200 font-body text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{svc.desc}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full flex-shrink-0 bg-white flex items-center justify-center text-[#FF5A00] group-hover:bg-[#FF5A00] group-hover:text-white transition-colors">
                    <ArrowRight />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
