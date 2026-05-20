import { motion } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";

const images = [
  { src: g2, alt: "White car with water droplets after a spot-free rinse", h: "tall", w: 1280, hgt: 1024 },
  { src: g1, alt: "Water splash on a black car during a professional car wash", h: "tall", w: 1280, hgt: 1024 },
  { src: g4, alt: "Hand washing a red car hood with a sponge at an outdoor wash station", h: "short", w: 1280, hgt: 1024 },
  { src: g3, alt: "Porsche wheel being cleaned with high-pressure water", h: "tall", w: 1280, hgt: 1024 },
];

export function Gallery() {
  return (
    <section className="relative py-32 lg:py-40">
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-end justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-electric mb-4">Gallery</div>
            <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
              Cinema-grade <span className="text-gradient">finishes</span>.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Every wash is a small piece of choreography - water, light, foam,
            and finish working in perfect harmony.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[140px] sm:auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-3xl group ${
                img.h === "tall" ? "row-span-3" : "row-span-2"
              } ${i === 0 ? "col-span-2" : ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.hgt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-cinema group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700 ease-cinema" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
