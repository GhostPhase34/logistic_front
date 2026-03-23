import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, Mail, Lock, User, Github } from 'lucide-react';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    // Initial entrance animations
    const ctx = gsap.context(() => {
      gsap.from(infoRef.current, {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
      gsap.from(formRef.current, {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const toggleMode = () => {
    // Add a tiny shake/fade animation when toggling modes
    gsap.fromTo('.form-content', 
      { opacity: 0, y: 10 }, 
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    );
    setIsLogin(!isLogin);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // mock behavior
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0B0E14] flex flex-col md:flex-row overflow-hidden font-body">
      
      {/* Back Button */}
      <Link to="/" className="absolute top-6 left-6 md:top-10 md:left-10 z-50 flex items-center gap-2 text-white/50 hover:text-white transition-colors uppercase tracking-widest text-xs font-heading font-bold bg-[#111620]/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/5">
        <ArrowLeft size={16} /> Back to Hub
      </Link>

      {/* Left Info Panel (Dark & Moody) */}
      <div className="w-full md:w-5/12 bg-[#0B0E14] flex flex-col relative z-10 px-6 py-24 md:p-24 overflow-hidden border-b md:border-b-0 md:border-r border-white/10 hidden md:flex min-h-[40vh]">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[80vw] md:w-[40vw] h-[80vw] md:h-[40vw] bg-[radial-gradient(circle,_#FF5A00_0%,_transparent_70%)] opacity-[0.05] -translate-y-1/2 translate-x-1/2 pointer-events-none blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[60vw] md:w-[30vw] h-[60vw] md:h-[30vw] bg-[radial-gradient(circle,_#00D2FF_0%,_transparent_70%)] opacity-[0.05] translate-y-1/2 -translate-x-1/2 pointer-events-none blur-3xl rounded-full"></div>

        <div className="flex-1 flex flex-col justify-center relative z-10" ref={infoRef}>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF5A00] to-[#FF8C00] flex items-center justify-center shadow-[0_0_30px_rgba(255,90,0,0.3)] mb-12">
            <span className="font-heading font-black text-2xl text-white">O</span>
          </div>

          <p className="text-[#00D2FF] font-heading font-black uppercase tracking-widest text-sm mb-4">
            Encrypted Gateway
          </p>
          <h1 className="text-4xl lg:text-5xl font-heading font-black text-white uppercase tracking-tighter leading-[1.1] mb-8">
            Access The <br />
            <span className="text-transparent text-border" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>Global Network.</span>
          </h1>
          <p className="text-gray-400 font-body text-lg leading-relaxed max-w-sm mb-12">
            Log in to your command center to execute shipments, trace live satellite pings, and optimize your supply chain matrix.
          </p>

          {/* Abstract graphic */}
          <div className="w-full max-w-sm h-48 border border-white/5 bg-gradient-to-br from-white/5 to-transparent rounded-3xl p-6 relative overflow-hidden flex items-end">
             <div className="absolute top-6 left-6 flex gap-2">
               <div className="w-2 h-2 rounded-full bg-red-500"></div>
               <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
             </div>
             <div className="w-full flex items-end gap-2 h-1/2 opacity-30">
               <div className="w-1/5 bg-[#FF5A00] h-[40%] rounded-t-sm"></div>
               <div className="w-1/5 bg-[#00D2FF] h-[70%] rounded-t-sm"></div>
               <div className="w-1/5 bg-white h-[30%] rounded-t-sm"></div>
               <div className="w-1/5 bg-[#FF5A00] h-[90%] rounded-t-sm"></div>
               <div className="w-1/5 bg-[#00D2FF] h-[100%] rounded-t-sm shadow-[0_0_15px_#00D2FF]"></div>
             </div>
          </div>
        </div>
      </div>

      {/* Right Form Panel (Sleek Glassmorphic) */}
      <div className="w-full md:w-7/12 bg-[#0B0E14] relative flex items-center justify-center p-6 sm:p-12 lg:p-24 min-h-[60vh]">
        <div ref={formRef} className="w-full max-w-md bg-[#111620] border border-white/10 p-8 sm:p-12 rounded-[2rem] shadow-2xl relative z-10 form-content">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-white uppercase tracking-tight mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-400 text-sm">
              {isLogin ? 'Enter your credentials to access the portal' : 'Register to interface with the OmniRoute system'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {!isLogin && (
              <div className="relative group">
                <label className="block text-xs font-heading font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                <div className="relative flex items-center">
                  <User size={18} className="absolute left-4 text-gray-400 group-focus-within:text-[#00D2FF] transition-colors" />
                  <input type="text" placeholder="John Doe" className="w-full bg-[#0B0E14] border border-white/10 rounded-xl px-12 py-4 text-white hover:border-white/20 focus:border-[#00D2FF] focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-all" required />
                </div>
              </div>
            )}
            
            <div className="relative group">
              <label className="block text-xs font-heading font-bold text-gray-500 uppercase tracking-wider mb-2">Secure Email</label>
              <div className="relative flex items-center">
                <Mail size={18} className="absolute left-4 text-gray-400 group-focus-within:text-[#00D2FF] transition-colors" />
                <input type="email" placeholder="agent@omniroute.com" className="w-full bg-[#0B0E14] border border-white/10 rounded-xl px-12 py-4 text-white hover:border-white/20 focus:border-[#00D2FF] focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-all" required />
              </div>
            </div>

            <div className="relative group">
              <label className="flex justify-between items-center text-xs font-heading font-bold text-gray-500 uppercase tracking-wider mb-2">
                <span>Passcode</span>
                {isLogin && <button type="button" className="text-[#FF5A00] hover:text-white transition-colors">Recover?</button>}
              </label>
              <div className="relative flex items-center">
                <Lock size={18} className="absolute left-4 text-gray-400 group-focus-within:text-[#00D2FF] transition-colors" />
                <input type="password" placeholder="••••••••••••" className="w-full bg-[#0B0E14] border border-white/10 rounded-xl px-12 py-4 text-white hover:border-white/20 focus:border-[#00D2FF] focus:outline-none focus:ring-1 focus:ring-[#00D2FF] transition-all" required />
              </div>
            </div>

            <button type="submit" className="w-full bg-white text-[#0B0E14] font-heading font-black uppercase tracking-widest rounded-xl py-4 mt-4 hover:bg-[#00D2FF] hover:text-white transition-all transform hover:scale-[1.02] shadow-xl">
              {isLogin ? 'Authenticate' : 'Initialize Account'}
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10"></div>
            <span className="text-gray-500 text-xs font-heading font-bold uppercase tracking-widest">Or Access Via</span>
            <div className="h-px flex-1 bg-white/10"></div>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-3 bg-[#0B0E14] border border-white/10 hover:border-white/30 rounded-xl py-4 transition-colors text-sm font-bold">
               <Github size={18} /> GitHub
            </button>
            <button className="flex-1 flex items-center justify-center gap-3 bg-[#0B0E14] border border-white/10 hover:border-white/30 rounded-xl py-4 transition-colors text-sm font-bold">
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
               Google
            </button>
          </div>

          <div className="mt-10 text-center text-sm text-gray-500">
            {isLogin ? "Don't have clearance yet?" : "Already part of the network?"}
            <button type="button" onClick={toggleMode} className="ml-2 text-white font-heading font-bold uppercase tracking-wider hover:text-[#00D2FF] transition-colors border-b border-transparent hover:border-[#00D2FF] pb-0.5">
              {isLogin ? 'Establish Identity' : 'Authenticate Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
