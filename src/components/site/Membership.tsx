import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Express",
    price: 29,
    tagline: "Unlimited express washes",
    features: ["Unlimited Express Wash", "Free vacuum stations", "Member-only lane", "Cancel anytime"],
    featured: false,
  },
  {
    name: "Deluxe",
    price: 39,
    tagline: "Most popular for daily drivers",
    features: ["Unlimited Deluxe Wash", "Wheel cleaner & polish", "Rain repellent included", "Priority access", "Cancel anytime"],
    featured: true,
  },
  {
    name: "Premium",
    price: 49,
    tagline: "The full ceramic experience",
    features: ["Unlimited Premium Wash", "Ceramic seal coat", "Hot wax & tire shine", "Undercarriage flush", "Members-only events"],
    featured: false,
  },
];

export function Membership() {
  return (
    <section id="membership" className="relative py-32 lg:py-40">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-electric/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-16 text-center mx-auto"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">Unlimited Wash Club</div>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
            Wash as often as you <span className="text-gradient">want.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            One flat monthly price. Drive in. Drive out shining. Repeat as many times as your Winnipeg winter demands.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 transition-all duration-700 ease-cinema hover:-translate-y-2 ${
                p.featured
                  ? "glass-strong ring-1 ring-electric/40 neon-glow"
                  : "glass hover:border-electric/30"
              }`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] uppercase tracking-widest bg-gradient-to-r from-electric to-cyan-neon text-background font-medium">
                  Best Value
                </div>
              )}

              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">{p.name}</div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-display text-6xl font-semibold">${p.price}</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <p className="text-sm text-muted-foreground mb-8">{p.tagline}</p>

              <a href="#contact"
                className={`block text-center rounded-full py-3 text-sm font-medium transition-all duration-500 ease-cinema mb-8 ${
                  p.featured
                    ? "bg-gradient-to-r from-electric to-cyan-neon text-background hover:scale-[1.02]"
                    : "glass hover:bg-foreground/5"
                }`}>
                Start membership
              </a>

              <ul className="space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <div className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-electric/20 text-electric shrink-0">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </div>
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
