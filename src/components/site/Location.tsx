import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export function Location() {
  return (
    <section id="location" className="relative py-32 lg:py-40">
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">Visit Us</div>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
            Find us on <span className="text-gradient">Parker Blvd</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 relative rounded-3xl overflow-hidden glass-strong p-2 aspect-[4/3] lg:aspect-auto lg:min-h-[500px]"
          >
            <iframe
              title="Giant Car &amp; Truck Wash on Google Maps"
              src="https://www.google.com/maps?q=1515+Parker+Blvd,+Brandon,+MB+R7A+7P7&output=embed"
              className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] rounded-2xl grayscale-[40%] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-6 left-6 z-10 glass-strong rounded-2xl p-4 flex items-center gap-3 pointer-events-none">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-electric to-cyan-neon neon-glow">
                <MapPin className="h-4 w-4 text-background" />
                <span className="absolute inset-0 rounded-full border border-electric" style={{ animation: "ripple 2.4s var(--ease-cinema) infinite" }} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">You'll find us here</div>
                <div className="font-display font-semibold text-sm">1515 Parker Blvd</div>
              </div>
            </div>
          </motion.div>

          {/* Info panels */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:col-span-2 grid grid-cols-1 gap-4"
          >
            <div className="rounded-3xl glass p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl glass-strong text-electric">
                  <MapPin className="h-4 w-4" />
                </div>
                <h3 className="font-display font-semibold">Address</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                1515 Parker Blvd<br />
                Brandon, Manitoba R7A 7P7<br />
                Canada
              </p>
            </div>

            <div className="rounded-3xl glass p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl glass-strong text-electric">
                  <Clock className="h-4 w-4" />
                </div>
                <h3 className="font-display font-semibold">Hours</h3>
              </div>
              <div className="text-sm text-muted-foreground space-y-1.5">
                <div className="flex justify-between"><span>Mon - Fri</span><span className="text-foreground">7:00 - 21:00</span></div>
                <div className="flex justify-between"><span>Saturday</span><span className="text-foreground">8:00 - 21:00</span></div>
                <div className="flex justify-between"><span>Sunday</span><span className="text-foreground">9:00 - 19:00</span></div>
              </div>
            </div>

            <div className="rounded-3xl glass p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl glass-strong text-electric">
                  <Phone className="h-4 w-4" />
                </div>
                <h3 className="font-display font-semibold">Contact</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Walk-in friendly, no booking required. Detailing by appointment.
              </p>
              <a href="tel:2047275228" className="mt-2 inline-block text-sm font-medium text-electric hover:underline">
                204-727-5228
              </a>
              <br />
              <a href="mailto:dionpeech@gmail.com" className="mt-1 inline-block text-sm font-medium text-electric hover:underline">
                dionpeech@gmail.com
              </a>
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=1515+Parker+Blvd,+Brandon,+MB"
              target="_blank" rel="noopener"
              className="group inline-flex items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-electric to-cyan-neon text-background font-medium py-5 hover:scale-[1.01] transition-transform duration-500 ease-cinema neon-glow"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
              <svg className="h-4 w-4 transition-transform duration-500 ease-cinema group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
