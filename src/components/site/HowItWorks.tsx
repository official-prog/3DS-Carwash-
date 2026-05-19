import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { n: "01", title: "Drive In", desc: "Pull up to our automated entry. Guide lights position your vehicle perfectly on the conveyor — no need to steer.", },
  { n: "02", title: "Automated Wash", desc: "Soft-touch foam applicators and triple-color suds envelop your car in a cinematic wash sequence.", },
  { n: "03", title: "Deep Clean & Rinse", desc: "High-pressure jets target wheels, undercarriage and tight panels. Every surface, every angle.", },
  { n: "04", title: "Spot-Free Dry", desc: "De-ionized water rinse followed by 200°F air blades — zero streaks, zero water spots.", },
  { n: "05", title: "Exit Shining", desc: "Drive out into our covered finish bay. Vacuum stations are free with every wash.", },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"]);

  return (
    <section id="how" className="relative py-32 lg:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-asphalt/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-24"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">How It Works</div>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
            Five stages. One <span className="text-gradient">flawless finish</span>.
          </h2>
        </motion.div>

        <div ref={ref} className="relative">
          {/* Vertical line */}
          <div className="absolute left-[18px] sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-border" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[18px] sm:left-1/2 sm:-translate-x-1/2 top-0 w-px bg-gradient-to-b from-electric to-cyan-neon shadow-[0_0_20px_rgba(0,194,255,0.6)]"
          />

          <div className="space-y-20 sm:space-y-32">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-center ${
                  i % 2 === 0 ? "" : "sm:[&>*:first-child]:order-2"
                }`}
              >
                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:text-right sm:pr-12" : "sm:pl-12"}`}>
                  <div className="font-display text-7xl sm:text-8xl font-semibold text-gradient opacity-80 leading-none mb-3">
                    {s.n}
                  </div>
                  <h3 className="font-display text-3xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md sm:ml-auto sm:mr-0">
                    {i % 2 === 0 ? s.desc : null}
                  </p>
                  <p className={`text-muted-foreground leading-relaxed max-w-md ${i % 2 === 0 ? "hidden" : ""}`}>
                    {s.desc}
                  </p>
                </div>

                {/* Node */}
                <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 top-2 flex h-9 w-9 items-center justify-center rounded-full glass-strong border-electric/40 neon-glow">
                  <div className="h-2 w-2 rounded-full bg-electric animate-pulse-glow" />
                </div>

                <div className="hidden sm:block">
                  {/* Visual placeholder card */}
                  <div className="relative aspect-[4/3] rounded-3xl glass overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-electric/10 to-transparent" />
                    <div className="absolute inset-0 grid-lines opacity-50" />
                    {/* Animated tunnel rings */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {[0, 1, 2].map((r) => (
                        <div
                          key={r}
                          className="absolute rounded-full border border-electric/40"
                          style={{
                            width: `${40 + r * 60}px`,
                            height: `${40 + r * 60}px`,
                            animation: `pulse-glow ${3 + r}s var(--ease-cinema) infinite`,
                            animationDelay: `${r * 0.5}s`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="absolute bottom-4 left-4 text-xs uppercase tracking-widest text-muted-foreground">
                      Stage {s.n}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
