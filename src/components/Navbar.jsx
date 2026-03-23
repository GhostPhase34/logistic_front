import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, User, Globe, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navRef = useRef(null);
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isLightPage = pathname === '/services' || pathname === '/tracking';
  
  // Dynamic styles based on page route (force dark text if open, else respect theme)
  const navStyle = (isLightPage && !isMobileMenuOpen)
    ? 'bg-white/80 backdrop-blur-md border-b border-gray-200 text-[#0B0E14] shadow-sm'
    : 'glass-card text-white';

  useEffect(() => {
    gsap.fromTo(navRef.current, 
      { y: -100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav ref={navRef} className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between transition-colors duration-300 ${navStyle}`}>
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2 cursor-pointer group z-50">
          <div className="w-8 h-8 rounded-full bg-[#FF5A00] flex items-center justify-center font-heading font-bold text-lg group-hover:rotate-180 transition-transform duration-500">
            O
          </div>
          <span className="font-heading font-bold text-xl tracking-wider">OmniRoute</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-body text-sm font-medium">
          <Link to="/services" className="hover:text-[#FF5A00] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#FF5A00] hover:after:w-full after:transition-all after:duration-300">Services</Link>
          <Link to="/tracking" className="hover:text-[#00D2FF] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#00D2FF] hover:after:w-full after:transition-all after:duration-300">Tracking</Link>
          <Link to="/industries" className="hover:text-[#FF5A00] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#FF5A00] hover:after:w-full after:transition-all after:duration-300">Industries</Link>
          <Link to="/how-it-works" className="hover:text-[#00D2FF] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-[#00D2FF] hover:after:w-full after:transition-all after:duration-300">How it Works</Link>
        </div>

        {/* Right Side Tools */}
        <div className="flex items-center gap-4 z-50">
          <button className="hidden sm:flex items-center gap-2 hover:text-[#00D2FF] transition-colors text-sm font-medium">
            <Globe size={18} /> EN
          </button>
          <Link to="/login" className="hidden sm:flex items-center gap-2 hover:text-[#FF5A00] transition-colors text-sm font-medium">
            <User size={18} /> Login
          </Link>
          <Link to="/quote" className="hidden md:block bg-[#FF5A00] hover:bg-[#E04D00] text-white px-5 py-2 rounded-full font-heading font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#FF5A00]/20 text-sm">
            Get Quote
          </Link>
          <button className="md:hidden p-2 active:scale-90 transition-transform" onClick={toggleMenu}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Full Screen Overlay */}
      <div className={`fixed inset-0 bg-[#0B0E14] z-40 flex flex-col items-center justify-center text-white transition-transform duration-500 ease-in-out font-heading font-bold uppercase ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          
          <div className="flex flex-col items-center gap-8 text-3xl md:text-5xl mt-12">
            <Link to="/services" onClick={closeMenu} className="hover:text-[#FF5A00] transition-colors">Services</Link>
            <Link to="/tracking" onClick={closeMenu} className="hover:text-[#00D2FF] transition-colors">Live Tracking</Link>
            <Link to="/industries" onClick={closeMenu} className="hover:text-[#FF5A00] transition-colors">Industries</Link>
            <Link to="/how-it-works" onClick={closeMenu} className="hover:text-[#00D2FF] transition-colors">How it Works</Link>
          </div>

          <div className="mt-16 flex flex-col items-center gap-6 w-full px-6 max-w-sm">
            <Link to="/quote" onClick={closeMenu} className="w-full bg-[#FF5A00] hover:bg-[#E04D00] text-white text-center px-8 py-5 rounded-full font-heading font-bold text-lg transition-all shadow-[0_0_30px_rgba(255,90,0,0.3)]">
              Get an Instant Quote
            </Link>
            
            <div className="flex w-full justify-between items-center px-4 mt-4 border-t border-white/10 pt-8 text-base">
              <button className="flex items-center gap-2 hover:text-[#00D2FF] transition-colors" onClick={() => { alert('Language selection modal triggered.'); closeMenu(); }}>
                <Globe size={22} className="text-[#00D2FF]" /> <span className="tracking-widest">Global (EN)</span>
              </button>
              <Link to="/login" className="flex items-center gap-2 hover:text-[#FF5A00] transition-colors" onClick={closeMenu}>
                <User size={22} className="text-[#FF5A00]" /> <span className="tracking-widest">Login</span>
              </Link>
            </div>
          </div>
      </div>
    </>
  );
};

export default Navbar;
