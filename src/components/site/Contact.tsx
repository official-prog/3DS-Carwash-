import { motion } from "framer-motion";
import { useState } from "react";

function Field({ label, type = "text", required, as = "input" }: { label: string; type?: string; required?: boolean; as?: "input" | "textarea" | "select" }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;

  const sharedProps = {
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValue(e.target.value),
    value,
    required,
    maxLength: as === "textarea" ? 1000 : 255,
    className: "peer w-full bg-transparent outline-none text-foreground placeholder-transparent",
  };

  return (
    <div className="relative">
      <div className={`relative rounded-2xl glass px-5 pt-7 pb-3 transition-all duration-500 ease-cinema ${focused ? "border-electric/40 neon-glow" : ""}`}>
        {as === "textarea" ? (
          <textarea rows={4} {...sharedProps} />
        ) : as === "select" ? (
          <select {...sharedProps} className={`${sharedProps.className} appearance-none cursor-pointer`}>
            <option value="" className="bg-card">Select vehicle type</option>
            <option className="bg-card">Sedan</option>
            <option className="bg-card">SUV</option>
            <option className="bg-card">Truck</option>
            <option className="bg-card">Sports / Luxury</option>
            <option className="bg-card">Other</option>
          </select>
        ) : (
          <input type={type} {...sharedProps} />
        )}
        <label
          className={`absolute left-5 pointer-events-none text-muted-foreground transition-all duration-500 ease-cinema ${
            active ? "top-2 text-[10px] uppercase tracking-widest text-electric" : "top-1/2 -translate-y-1/2 text-sm"
          }`}
        >
          {label}{required && " *"}
        </label>
      </div>
    </div>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-32 lg:py-40">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric/[0.03] to-transparent" />
      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">Get In Touch</div>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
            Questions? <span className="text-gradient">Talk to us.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Tell us about your vehicle and what you're after — we'll get back to you fast.
          </p>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Field label="Full name" required />
          <Field label="Email" type="email" required />
          <div className="sm:col-span-2">
            <Field label="Vehicle type" as="select" />
          </div>
          <div className="sm:col-span-2">
            <Field label="Message" as="textarea" required />
          </div>
          <div className="sm:col-span-2 flex items-center justify-between gap-4 flex-wrap mt-2">
            <p className="text-xs text-muted-foreground">We typically reply within 24 hours.</p>
            <button
              type="submit"
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-electric to-cyan-neon text-background px-8 py-4 text-sm font-medium overflow-hidden transition-transform duration-500 ease-cinema hover:scale-[1.03] neon-glow"
            >
              <span className="relative z-10">{sent ? "Message sent ✓" : "Send message"}</span>
              <svg className="relative z-10 h-4 w-4 transition-transform duration-500 ease-cinema group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
