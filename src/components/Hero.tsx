import { motion } from "motion/react";
import { Mail, Phone, Instagram, ArrowDown, Sparkles } from "lucide-react";
import { PROFILE_INFO } from "../data";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-dark-bg text-white flex flex-col justify-between overflow-hidden pt-28 pb-12">
      {/* Abstract Design Grid Graphic backplane with gold/warm accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.06)_0%,rgba(10,10,10,1)_85%)] z-0 pointer-events-none" />
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#c5a059_1px,transparent_1px),linear-gradient(to_bottom,#c5a059_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="flex-grow flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-12 w-full z-10 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Brutalist Elegant Serif Title Text */}
          <div className="lg:col-span-8 select-none">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-neutral-500 font-mono mb-4 block">PORTFOLIO — 2026</span>
              <h1 className="text-[14vw] sm:text-[10vw] lg:text-[8.5vw] font-serif leading-[0.8] tracking-tight text-white mb-2">
                Vincent
              </h1>
              <h1 className="text-[14vw] sm:text-[10vw] lg:text-[8.5vw] font-serif leading-[0.8] tracking-tight text-white flex items-baseline">
                Alvaro<span className="text-accent text-[6vw] ml-1">.</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-8 flex items-center space-x-3 text-accent font-serif italic text-base md:text-lg tracking-wide border-l-2 border-accent/40 pl-4"
            >
              <Sparkles size={16} className="text-accent animate-pulse" />
              <span>Interior Designer & Spatial Planner</span>
            </motion.div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end h-full">
            <motion.div
              initial={{ opacity: 0, x: 42, y: 18, scale: 0.96, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ delay: 0.48, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="group/hero-card relative overflow-hidden rounded-sm border border-neutral-800 bg-card-bg/90 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.34)] backdrop-blur transition-colors duration-500 hover:border-accent/55 md:p-8"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(197,160,89,0.16),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.045),transparent_38%)] opacity-70 transition-opacity duration-500 group-hover/hero-card:opacity-100" />
              <div className="hero-card-trace pointer-events-none absolute inset-0" />
              <div className="hero-card-sweep pointer-events-none absolute inset-0 opacity-0 group-hover/hero-card:opacity-100" />

              <div className="relative z-10 mb-5 flex items-start justify-between gap-5 border-b border-neutral-800/80 pb-5">
                <div>
                  <h3 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">DESIGN FOCUS</h3>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent/80">SPATIAL PORTFOLIO REVIEW</span>
                </div>
                <span className="shrink-0 border border-accent/30 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-accent/90">
                  2024-2026
                </span>
              </div>

              <h2 className="relative z-10 mb-4 font-serif text-xl tracking-tight text-white md:text-2xl">Balancing materiality, light & custom architectural spatiality.</h2>
              <p className="relative z-10 mb-6 font-mono text-xs font-light leading-relaxed text-neutral-400">
                Seeking an intensive interior design internship to deliver sophisticated solutions across luxury residential, commercial, and hospitality projects.
              </p>
              
              <button
                onClick={() => {
                  const el = document.getElementById("about");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group/hero-cta relative z-10 flex w-full cursor-pointer items-center justify-center space-x-3 overflow-hidden rounded-sm bg-accent px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#0a0a0a] shadow-[0_8px_22px_rgba(197,160,89,0.16)] transition-all duration-300 hover:bg-white hover:shadow-[0_12px_30px_rgba(197,160,89,0.24)]"
              >
                <span className="absolute inset-0 translate-y-full bg-white/35 transition-transform duration-300 ease-out group-hover/hero-cta:translate-y-0" />
                <span>ABOUT VINCENT</span>
                <ArrowDown size={14} className="relative z-10 transition-transform duration-300 group-hover/hero-cta:translate-y-1" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* METADATA BAR at the very bottom */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 border-t border-neutral-900/60 mt-16 pt-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-neutral-500 font-mono text-xs tracking-wider">
        <div className="flex items-center space-x-2">
          <Instagram size={14} className="text-accent/60" />
          <span className="hover:text-accent transition-colors cursor-pointer">{PROFILE_INFO.instagram}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Mail size={14} className="text-accent/60" />
          <a href={`mailto:${PROFILE_INFO.email}`} className="hover:text-accent transition-colors">
            {PROFILE_INFO.email}
          </a>
        </div>
        <div className="flex items-center space-x-2">
          <Phone size={14} className="text-accent/60" />
          <span>{PROFILE_INFO.phone}</span>
        </div>
      </div>
    </section>
  );
}
