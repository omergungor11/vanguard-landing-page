/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from "react";
import { ArrowUpRight, Award, Crown, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const navLinks = ["Projects", "Studio", "Offerings", "Inquire"];

  // Ensure video auto-plays correctly on mount (safeguard for browser autoplay policies)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay blocked or video error:", err);
      });
    }
  }, []);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setInquirySubmitted(true);
      setTimeout(() => {
        setInquirySubmitted(false);
        setInquiryOpen(false);
        setEmail("");
        setMessage("");
      }, 3500);
    }
  };

  const handleNavLinkClick = (link: string) => {
    setMenuOpen(false);
    if (link === "Inquire") {
      setInquiryOpen(true);
    } else {
      // Smooth scroll if anchor exists, otherwise show a mini-overlay confirmation
      const target = document.getElementById(link.toLowerCase());
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div id="vanguard-app" className="relative h-screen w-full overflow-hidden bg-black text-white font-inter select-none">
      {/* Background Video */}
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-60"
      />

      {/* Dark Ambient Overlay (Gradient) for Premium Typography & Immersive Contrast */}
      <div className="absolute inset-0 gradient-overlay z-0" />

      {/* Decorative Grid Mesh overlay for a subtle high-end design pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none z-0" />

      {/* Primary Layout Wrapper */}
      <div className="relative z-10 h-full w-full flex flex-col justify-between">
        
        {/* Navbar */}
        <nav className="w-full flex items-center justify-between px-6 sm:px-10 lg:px-16 py-6 lg:py-8 border-b border-white/5 bg-black/10 backdrop-blur-[2px]">
          {/* Left: Brand Name */}
          <a href="#" className="font-podium text-white font-bold uppercase text-2xl sm:text-3xl tracking-wider hover:opacity-90 transition-opacity">
            VANGUARD
          </a>

          {/* Center: Navigation Links (hidden on mobile) */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => handleNavLinkClick(link)}
                className="font-inter text-xs font-semibold text-white/80 tracking-widest uppercase hover:text-white transition-colors duration-300 cursor-pointer"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Right: CTA Button (hidden on mobile) */}
          <div className="hidden md:block">
            <button
              onClick={() => setInquiryOpen(true)}
              className="group border border-white/30 hover:border-white/80 px-6 py-3 text-xs tracking-widest uppercase hover:bg-white/10 transition-all duration-300 flex items-center gap-1 cursor-pointer font-semibold"
            >
              GET IN TOUCH
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Right: Hamburger button (visible below md) */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden flex flex-col justify-center items-end space-y-1.5 p-2 -mr-2 cursor-pointer"
            aria-label="Open Menu"
          >
            <div className="w-6 h-0.5 bg-white" />
            <div className="w-6 h-0.5 bg-white" />
            <div className="w-4 h-0.5 bg-white" />
          </button>
        </nav>

        {/* Hero Content Area */}
        <main className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 max-w-7xl w-full mx-auto py-8">
          
          {/* 1. Tagline */}
          <div className="animate-fade-up flex items-center gap-2.5 mb-6 lg:mb-8">
            <Crown className="w-4 h-4 text-white/70" />
            <span className="text-white/70 text-xs sm:text-sm font-inter tracking-[0.3em] uppercase font-semibold">
              World-Class Digital Collective
            </span>
          </div>

          {/* 2. Main Heading */}
          <h1 className="animate-fade-up-delay-1 font-podium text-white uppercase leading-[0.88] tracking-tight text-[clamp(2.8rem,8.5vw,6.5rem)] mb-10 flex flex-col">
            <span>Design.</span>
            <span>Disrupt.</span>
            <span>Conquer.</span>
          </h1>

          {/* Horizontal Layout for Subtext + Stats as requested in the Immersive UI layout */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 lg:gap-16 w-full">
            
            {/* Left Block: Subtext & CTA */}
            <div className="max-w-md w-full">
              {/* 3. Subtext */}
              <p className="animate-fade-up-delay-2 text-white/70 text-sm sm:text-base font-inter leading-relaxed">
                We build fierce brand identities <br className="hidden sm:inline" />
                that don't just turn heads — <strong className="text-white font-bold">they lead.</strong>
              </p>

              {/* 4. CTA Row */}
              <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                <button
                  onClick={() => setInquiryOpen(true)}
                  className="group bg-black border border-white/10 hover:border-white/30 text-white flex items-center gap-4 px-6 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-950 transition-all duration-300 cursor-pointer shadow-lg shadow-white/5 hover:scale-[1.01]"
                >
                  SEE OUR WORK
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-white" />
                </button>

                <div className="hidden sm:flex items-center gap-4 border-l border-white/10 pl-6 h-12">
                  <Award className="w-8 h-8 text-white/40" />
                  <div className="text-white/40 text-[10px] tracking-widest uppercase leading-tight font-inter">
                    <div>Top-Rated</div>
                    <div className="font-bold text-white/60">Brand Studio</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Block: 5. Stats Row */}
            <div className="animate-fade-up-delay-4 flex flex-wrap sm:flex-nowrap gap-8 sm:gap-12 lg:gap-16">
              <div className="flex flex-col items-start border-l border-white/10 pl-4 sm:pl-6 min-w-[120px]">
                <span className="font-inter text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  250+
                </span>
                <span className="text-white/40 text-[9px] sm:text-xs tracking-widest uppercase mt-1 font-medium">
                  Brands Transformed
                </span>
              </div>
              <div className="flex flex-col items-start border-l border-white/10 pl-4 sm:pl-6 min-w-[120px]">
                <span className="font-inter text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  95%
                </span>
                <span className="text-white/40 text-[9px] sm:text-xs tracking-widest uppercase mt-1 font-medium">
                  Client Retention
                </span>
              </div>
              <div className="flex flex-col items-start border-l border-white/10 pl-4 sm:pl-6 min-w-[120px]">
                <span className="font-inter text-white text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  10+
                </span>
                <span className="text-white/40 text-[9px] sm:text-xs tracking-widest uppercase mt-1 font-medium">
                  Years Active
                </span>
              </div>
            </div>

          </div>

        </main>

        {/* Bottom Decorative Bar from the Immersive UI design theme */}
        <div className="relative z-20 h-[2px] bg-white/5 mx-6 sm:mx-10 lg:mx-16 mb-2 overflow-hidden rounded-full">
          <div className="h-full bg-white/30 w-1/3 animate-pulse"></div>
        </div>

        {/* Minimal Bottom Info Line */}
        <footer className="w-full flex flex-col sm:flex-row justify-between items-center px-6 sm:px-10 lg:px-16 py-5 border-t border-white/5 text-[9px] sm:text-xs tracking-widest text-white/40 uppercase bg-black/10 backdrop-blur-[2px]">
          <span>© 2026 VANGUARD. ALL RIGHTS RESERVED.</span>
          <span className="mt-1 sm:mt-0 font-medium">SHAPING DIGITAL EMPIRES</span>
        </footer>

      </div>

      {/* Mobile Menu Overlay (below md only) */}
      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-md transition-all duration-500 flex flex-col justify-between md:pointer-events-none md:opacity-0 md:invisible ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {/* Header matches Navbar */}
        <div className="w-full flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5 lg:py-7 border-b border-white/5">
          <span className="font-podium text-white font-bold uppercase text-2xl sm:text-3xl tracking-wider">
            VANGUARD
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 -mr-2 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Close Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Centered Vertically Nav Links */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6 sm:gap-8 px-6">
          {navLinks.map((link, i) => (
            <button
              key={link}
              onClick={() => handleNavLinkClick(link)}
              className="font-podium text-4xl sm:text-5xl text-white uppercase tracking-wider hover:text-white/50 transition-colors cursor-pointer"
              style={{
                transitionDelay: `${i * 80 + 100}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                transitionProperty: "opacity, transform",
                transitionDuration: "500ms",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {link}
            </button>
          ))}

          {/* GET IN TOUCH with same staggered delay */}
          <button
            onClick={() => {
              setMenuOpen(false);
              setInquiryOpen(true);
            }}
            className="mt-4 font-inter text-xs tracking-widest uppercase border border-white/30 hover:border-white/80 px-8 py-4 text-white hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer font-bold"
            style={{
              transitionDelay: `${4 * 80 + 100}ms`,
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "500ms",
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            GET IN TOUCH
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu bottom text */}
        <div className="py-6 text-center text-[9px] tracking-widest text-white/30 uppercase">
          VANGUARD DESIGN COLLECTIVE
        </div>
      </div>

      {/* Sleek, Premium Inquiry Modal (Contact Modal) */}
      <AnimatePresence>
        {inquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop with Framer Motion */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInquiryOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Content container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
              className="relative w-full max-w-lg bg-neutral-950 border border-white/10 p-6 sm:p-10 z-10 rounded-sm"
            >
              <button
                onClick={() => setInquiryOpen(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white p-2 transition-colors cursor-pointer"
                aria-label="Close Inquiry Dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {!inquirySubmitted ? (
                <form onSubmit={handleInquirySubmit} className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-white/60 text-xs tracking-widest uppercase">
                      <Crown className="w-3.5 h-3.5 text-white/80" />
                      Initiate Disruption
                    </div>
                    <h2 className="font-podium text-2xl sm:text-3xl tracking-wide uppercase text-white">
                      Inquire.
                    </h2>
                    <p className="text-white/50 text-xs sm:text-sm font-inter">
                      Tell us about your brand challenge. We build digital empires for those who refuse to be forgotten.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-white/40 mb-1.5 font-bold">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. director@brand.com"
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-white/50 transition-colors font-inter"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-white/40 mb-1.5 font-bold">
                        Brief Project Scope
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="What are we conquering?"
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-white/50 transition-colors font-inter resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-white hover:bg-neutral-200 text-black py-4 text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    SEND BRIEF
                    <ArrowUpRight className="w-4 h-4 text-black" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10 space-y-4"
                >
                  <Crown className="w-12 h-12 text-white animate-pulse" />
                  <h3 className="font-podium text-xl sm:text-2xl text-white uppercase tracking-widest">
                    Brief Locked.
                  </h3>
                  <p className="text-white/60 text-xs sm:text-sm font-inter max-w-xs leading-relaxed">
                    Our creative directors will evaluate your inquiry and respond within 2 hours. Welcome to the Vanguard.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
