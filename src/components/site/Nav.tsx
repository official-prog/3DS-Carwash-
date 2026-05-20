import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "Process" },
  { href: "#membership", label: "Membership" },
  { href: "#trust", label: "Trust" },
  { href: "#location", label: "Location" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ease-cinema ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-700 ease-cinema ${
          scrolled ? "glass-strong" : ""
        }`}>
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="relative h-8 w-8 rounded-full bg-gradient-to-br from-electric to-cyan-neon neon-glow">
              <div className="absolute inset-1 rounded-full bg-background/80 backdrop-blur" />
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-electric">G</div>
            </div>
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold tracking-tight">Giant Car &amp; Truck Wash</div>
              <div className="text-[10px] text-muted-foreground tracking-widest uppercase">Brandon · MB</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-500 ease-cinema relative group">
                {l.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px bg-electric scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-cinema origin-left" />
              </a>
            ))}
          </nav>
          <a href="#membership"
            className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass hover:bg-electric/20 hover:border-electric/40 transition-all duration-500 ease-cinema">
            <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse-glow" />
            Join Membership
          </a>
        </div>
      </div>
    </motion.header>
  );
}
