import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/hero-wash.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* Cinematic image layer */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury sports car entering a futuristic neon-lit automated car wash tunnel with cinematic water droplets and fog"
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/40" />
      </motion.div>

      {/* Floating water droplets */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-electric/40 blur-sm animate-float-drop"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              width: `${4 + (i % 4) * 3}px`,
              height: `${4 + (i % 4) * 3}px`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* Light leak */}
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-electric/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-neon/10 blur-[120px] pointer-events-none" />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-32 min-h-screen flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="inline-flex items-center gap-2 self-start rounded-full glass px-4 py-1.5 text-xs tracking-widest uppercase text-muted-foreground mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse-glow" />
          1515 Parker Blvd · Brandon, MB
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl"
        >
          Giant Car &amp;{" "}
          <span className="text-gradient neon-text">Truck Wash</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed"
        >
          Fast, reliable, and thorough car &amp; truck cleaning at 1515 Parker Blvd —
          where your ride gets the ultimate clean in Brandon, MB.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <a href="#services"
            className="group relative inline-flex items-center gap-3 rounded-full bg-foreground text-background px-7 py-4 text-sm font-medium overflow-hidden transition-transform duration-500 ease-cinema hover:scale-[1.03]">
            <span className="relative z-10">Wash Packages</span>
            <svg className="relative z-10 h-4 w-4 transition-transform duration-500 ease-cinema group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            <span className="absolute inset-0 bg-gradient-to-r from-electric to-cyan-neon opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-cinema" />
          </a>
          <a href="https://www.google.com/maps/dir/?api=1&destination=1515+Parker+Blvd,+Brandon,+MB" target="_blank" rel="noopener"
            className="group inline-flex items-center gap-3 rounded-full glass-strong px-7 py-4 text-sm font-medium hover:border-electric/40 transition-all duration-500 ease-cinema">
            <svg className="h-4 w-4 text-electric" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
            Get Directions
          </a>
          <a href="tel:2047275228"
            className="group inline-flex items-center gap-3 rounded-full glass-strong px-7 py-4 text-sm font-medium hover:border-electric/40 transition-all duration-500 ease-cinema">
            <svg className="h-4 w-4 text-electric" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6.29 6.29l.94-.94a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            204-727-5228
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl glass max-w-3xl"
        >
          {[
            ["3 min", "Wash time"],
            ["100%", "Spot-free rinse"],
            ["7", "Premium services"],
            ["4.9★", "Local rating"],
          ].map(([v, l]) => (
            <div key={l} className="p-5 bg-background/40">
              <div className="font-display text-2xl font-semibold text-gradient">{v}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

    </section>
  );
}
