import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ShieldCheck, Zap, Users, ArrowRight } from 'lucide-react';

export default function LandingPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center selection:bg-[#FF3D7F]/30 selection:text-white">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FF3D7F] opacity-[0.07] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[5%] w-[400px] h-[400px] bg-[#3D7FFF] opacity-[0.05] blur-[100px] rounded-full pointer-events-none" />

      {/* Navbar Container Wrapper */}
      <nav className="zuup-nav w-full h-[76px] flex items-center justify-center px-6">
        <div className="zuup-nav-shell w-full max-w-[960px] flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#FF3D7F] rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight text-lg text-white">ZUUP<span className="text-[#FF3D7F]">.</span></span>
          </div>
          <button 
            onClick={onLogin}
            className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] font-bold tracking-wide uppercase hover:bg-white/10 transition-all text-white"
          >
            Sign In
          </button>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 pt-40 pb-20 flex flex-col items-center z-10 text-center">
        
        {/* Hero Section */}
        <section className="w-full flex flex-col items-center justify-center mb-24 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#FF3D7F]/20 bg-[#FF3D7F]/5 mb-6"
          >
            <span className="w-2 h-2 bg-[#FF3D7F] rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF3D7F]">Newsletter Waitlist Open</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-6xl font-bold tracking-tight leading-[1.1] max-w-[800px] mb-6 text-white"
          >
            The signal, <br/>
            <span className="text-slate-400 italic font-normal">without the noise.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-lg text-slate-400 max-w-[580px] mb-10 leading-relaxed"
          >
            Join 10,000+ top engineers and builders receiving weekly deep-dives on system architecture, modern frontend patterns, and the business of software.
          </motion.p>
          
          <motion.form 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            onSubmit={handleSubmit}
            className="w-full max-w-[480px] p-1.5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col sm:flex-row gap-2 sm:gap-0"
          >
            <div className="relative flex-1 group flex items-center">
              <Mail className="absolute left-4 w-5 h-5 text-slate-500 group-focus-within:text-[#FF3D7F] transition-colors" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@startup.com"
                className="w-full bg-transparent border-none outline-none py-3 pl-12 pr-6 text-sm text-white placeholder:text-slate-500 transition-all focus:ring-0"
              />
            </div>
            
            <button 
              type="submit"
              disabled={submitted}
              className="px-8 py-3 rounded-xl bg-[#FF3D7F] text-white font-bold text-sm shadow-[0_0_20px_rgba(255,61,127,0.3)] hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {submitted ? "Subscribed!" : "Subscribe Now"}
              {!submitted && <ArrowRight className="w-4 h-4" />}
            </button>
          </motion.form>
          <p className="mt-4 text-[11px] text-slate-500">No spam. Unsubscribe anytime. High-density content only.</p>
        </section>

        {/* Value Props / Features Grid */}
        <section className="w-full max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <FeatureCard 
            icon={<Zap className="w-5 h-5 text-[#FF3D7F]" />}
            title="High Signal"
            description="No fluff, no filler. Just dense, actionable insights delivered directly to your primary inbox."
            delay={0.4}
          />
          <FeatureCard 
            icon={<Users className="w-5 h-5 text-[#FF3D7F]" />}
            title="Exclusive Community"
            description="Join a vetted private community of senior engineers and founders sharing unvarnished takes on tech."
            delay={0.5}
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-5 h-5 text-[#FF3D7F]" />}
            title="Zero Noise"
            description="We respect your attention. No spam, no list renting, and you can unsubscribe in a single click."
            delay={0.6}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full h-auto md:h-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-6 md:py-0 bg-black/20 mt-auto">
        <p className="text-[10px] text-slate-500 uppercase tracking-widest leading-none mb-4 md:mb-0">© {new Date().getFullYear()} ZUUP.DEV</p>
        <div className="flex gap-8">
          <a href="#" className="text-[10px] text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Twitter</a>
          <a href="#" className="text-[10px] text-slate-500 hover:text-white uppercase tracking-widest transition-colors">GitHub</a>
          <a href="#" className="text-[10px] text-slate-500 hover:text-white uppercase tracking-widest transition-colors">Privacy</a>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm group hover:border-white/10 transition-colors cursor-default"
    >
      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-bold mb-2 text-white">{title}</h3>
      <p className="text-xs text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
