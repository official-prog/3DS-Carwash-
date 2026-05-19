import { motion } from "framer-motion";
import { useState } from "react";
import { Shield, Clock, CreditCard, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Why do I see a pending charge before my wash is finalized?",
    a: "A pending transaction is a temporary authorization placed by your bank to confirm funds are available. It is not a final charge. Once the wash is processed, the pending authorization is replaced with the actual wash amount.",
  },
  {
    q: "How long until the pending charge clears?",
    a: "Transactions are posted daily. Most banks finalize the charge within 1–2 business days, though some financial institutions may take up to 5 business days to remove pending authorizations.",
  },
  {
    q: "Will I ever be charged more than my wash cost?",
    a: "No. You are only charged the actual wash price. Any difference between the pending authorization and your wash amount is automatically released back to your account by your card provider.",
  },
  {
    q: "Where can I see my finalized charges?",
    a: "Your final charge will appear in your bank statement under \"Cloud Car Wash, Winnipeg\". Members can also view their wash history at any time inside the membership portal.",
  },
];

export function Trust() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="trust" className="relative py-32 lg:py-40">
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">Trust & Transparency</div>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
            Clear billing. <span className="text-gradient">No surprises.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            We believe in showing you exactly how our payment process works — so
            you always know what's happening with your card.
          </p>
        </motion.div>

        {/* Banking-style highlight card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-12"
        >
          {[
            { icon: Shield, title: "Pending ≠ Charged", desc: "A pending transaction is a temporary hold used to confirm funds availability." },
            { icon: CreditCard, title: "Actual amount only", desc: "Your final wash cost replaces the pending authorization once processed by your card provider." },
            { icon: Clock, title: "Posted daily", desc: "Transactions post daily. Some banks may take up to 5 business days to finalize charges." },
          ].map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={i} className="relative rounded-3xl glass p-7 overflow-hidden group hover:border-electric/30 transition-all duration-700 ease-cinema">
                <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-electric/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-cinema" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl glass-strong text-electric mb-5">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Statement-style explainer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl glass-strong p-8 mb-12 max-w-3xl"
        >
          <div className="flex items-center justify-between mb-5 pb-5 border-b border-border">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Sample transaction</div>
              <div className="font-display font-semibold mt-1">Cloud Car Wash · Winnipeg</div>
            </div>
            <div className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 text-[10px] uppercase tracking-widest">Pending</div>
          </div>
          <div className="grid grid-cols-2 gap-y-3 text-sm">
            <div className="text-muted-foreground">Pre-authorization</div>
            <div className="text-right font-medium">$25.00</div>
            <div className="text-muted-foreground">Actual wash (Deluxe)</div>
            <div className="text-right font-medium text-electric">$18.00</div>
            <div className="text-muted-foreground">Released back to you</div>
            <div className="text-right text-muted-foreground">$7.00</div>
          </div>
          <p className="text-xs text-muted-foreground mt-5 italic">
            "A pending transaction is a temporary authorization used to confirm funds availability.
            Your actual wash amount replaces the pending authorization once processed by your card provider."
          </p>
        </motion.div>

        {/* FAQ accordion */}
        <div className="max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="rounded-2xl glass overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-display font-medium pr-4">{f.q}</span>
                <ChevronDown className={`h-5 w-5 text-electric shrink-0 transition-transform duration-500 ease-cinema ${open === i ? "rotate-180" : ""}`} />
              </button>
              <div
                className="grid transition-all duration-700 ease-cinema"
                style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
