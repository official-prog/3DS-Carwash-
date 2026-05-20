import { motion } from "framer-motion";
import { Droplets, Sparkles, Crown, Wrench, Wind, Car, Infinity as InfinityIcon } from "lucide-react";

const services = [
  { icon: Droplets, name: "Basic Wash", price: "$14", time: "3 min", features: ["Pre-soak", "Foam bath", "High-pressure rinse", "Air dry"], accent: false },
  { icon: Sparkles, name: "Deluxe Wash", price: "$20", time: "5 min", features: ["Everything in Basic", "Triple-foam polish", "Wheel cleaner", "Rain repellent"], accent: false },
  { icon: Crown, name: "Ultimate Wash", price: "$28", time: "7 min", features: ["Everything in Deluxe", "Ceramic seal coat", "Tire shine", "Spot-free rinse", "Hot wax"], accent: true },
  { icon: Car, name: "Truck Wash", price: "$22", time: "5 min", features: ["Full-size truck & SUV", "Undercarriage flush", "High-reach foam wash", "Mud & grime removal"], accent: false },
  { icon: Wrench, name: "Salt Shield", price: "+$6", time: "Add-on", features: ["Winter salt removal", "Anti-rust undercoat", "Full underbody flush", "Corrosion protection"], accent: false },
  { icon: Wind, name: "Auto Detailing", price: "Call us", time: "By appt", features: ["Interior deep clean", "Paint polish & wax", "Leather conditioning", "Engine bay clean"], accent: false },
  { icon: InfinityIcon, name: "Membership Plans", price: "From $29/mo", time: "Unlimited", features: ["Unlimited washes", "Priority lane", "Member discounts"], accent: true },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 lg:py-40">
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[800px] rounded-full bg-electric/5 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-20"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">Wash Packages</div>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
            Built for cars, trucks, and everything <span className="text-gradient">in between</span>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            From a quick basic wash to a full ultimate detail with Salt Shield protection —
            choose the experience that matches your vehicle and Manitoba's toughest seasons.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
                className={`group relative overflow-hidden rounded-3xl p-7 glass hover:border-electric/40 transition-all duration-700 ease-cinema ${
                  s.accent ? "lg:row-span-1 ring-1 ring-electric/20" : ""
                }`}
              >
                {/* hover light */}
                <div className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-cinema pointer-events-none"
                     style={{ background: "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), oklch(0.78 0.18 220 / 0.15), transparent 60%)" }} />

                <div className="relative flex items-start justify-between mb-6">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    s.accent ? "bg-gradient-to-br from-electric to-cyan-neon text-background neon-glow" : "glass-strong text-electric"
                  } transition-transform duration-700 ease-cinema group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  {s.accent && (
                    <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-electric/15 text-electric border border-electric/30">
                      Most popular
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-semibold mb-1">{s.name}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-display font-semibold text-gradient">{s.price}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest">· {s.time}</span>
                </div>

                <ul className="space-y-2.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <svg className="h-4 w-4 mt-0.5 text-electric shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
