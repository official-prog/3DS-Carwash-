import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.floor(eased * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

const testimonials = [
  { name: "Marcus L.", role: "Brandon, MB", text: "Best wash in the city. The ultimate ceramic seal lasted through two months of Manitoba slush - incredible." },
  { name: "Priya S.", role: "Brandon East", text: "Membership pays for itself in two weeks. I'm in and out in under five minutes every time." },
  { name: "James W.", role: "Brandon West", text: "Finally a car wash that treats my truck like the investment it is. Salt Shield is a game changer for winters here." },
  { name: "Élise R.", role: "Rosser Ave", text: "Great staff and always spotless results. The Salt Shield add-on is worth every penny come January." },
];

export function Testimonials() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl glass mb-20">
          {[
            { n: 250000, s: "+", l: "Washes delivered" },
            { n: 4800, s: "+", l: "Active members" },
            { n: 99, s: "%", l: "Spot-free finish" },
            { n: 4.9, s: "★", l: "Google rating" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="p-8 bg-background/40"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-gradient">
                {s.n < 10 ? s.n.toFixed(1) : <Counter to={s.n} />}{s.s}
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.l}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">Customer Experience</div>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
            Brandon trusts <span className="text-gradient">Giant</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="group relative rounded-3xl glass p-8 hover:border-electric/30 transition-all duration-700 ease-cinema"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="h-4 w-4 text-electric" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z"/></svg>
                ))}
              </div>
              <p className="text-lg leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-electric to-cyan-neon flex items-center justify-center text-background font-display font-semibold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-medium text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
