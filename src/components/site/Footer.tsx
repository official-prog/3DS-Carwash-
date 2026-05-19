export function Footer() {
  return (
    <footer className="relative border-t border-border py-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-electric to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-40 w-[600px] rounded-full bg-electric/10 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="relative h-9 w-9 rounded-full bg-gradient-to-br from-electric to-cyan-neon neon-glow">
                <div className="absolute inset-1 rounded-full bg-background/80 backdrop-blur" />
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-electric">C</div>
              </div>
              <div>
                <div className="font-display font-semibold">Cloud Car Wash</div>
                <div className="text-[10px] text-muted-foreground tracking-widest uppercase">Winnipeg · MB</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Premium automated car wash on St Mary's Rd. Fast, modern,
              spot-free finishes designed for Winnipeg drivers.
            </p>
            <a href="#membership"
              className="inline-flex items-center gap-2 mt-6 rounded-full glass px-5 py-2.5 text-sm hover:border-electric/40 transition-all duration-500 ease-cinema">
              <span className="h-1.5 w-1.5 rounded-full bg-electric animate-pulse-glow" />
              Join the Wash Club
            </a>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Explore</div>
            <ul className="space-y-3 text-sm">
              <li><a href="#services" className="hover:text-electric transition-colors duration-500 ease-cinema">Wash Packages</a></li>
              <li><a href="#how" className="hover:text-electric transition-colors duration-500 ease-cinema">How It Works</a></li>
              <li><a href="#membership" className="hover:text-electric transition-colors duration-500 ease-cinema">Membership</a></li>
              <li><a href="#trust" className="hover:text-electric transition-colors duration-500 ease-cinema">Trust & Billing</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Visit</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>1677 St Mary's Rd</li>
              <li>Winnipeg, MB, Canada</li>
              <li className="pt-2 text-foreground">Mon - Sun · 7am – 9pm</li>
            </ul>
            <div className="flex gap-2 mt-5">
              {["IG", "FB", "GG"].map((s) => (
                <a key={s} href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full glass text-xs hover:border-electric/40 hover:text-electric transition-all duration-500 ease-cinema">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-border text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Cloud Car Wash. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#trust" className="hover:text-foreground transition-colors">Billing</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
