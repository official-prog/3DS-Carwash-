import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Membership } from "@/components/site/Membership";
import { Trust } from "@/components/site/Trust";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { Location } from "@/components/site/Location";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useLenis } from "@/lib/lenis";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "3D'S Carwash - Neepawa, MB | Car Wash & Auto Detailing" },
      { name: "description", content: "3D'S Carwash – Professional car wash and auto detailing at 141 Main Street West, Neepawa, MB R0J1H0. Fast, reliable, spot-free results every time." },
      { name: "keywords", content: "Neepawa Car Wash, 3DS Carwash, Car Wash Manitoba, Auto Detailing Neepawa, Express Car Wash, Spot-Free Car Wash, Car Wash Near Me, Neepawa MB" },
      { property: "og:title", content: "3D'S Carwash - Neepawa, MB" },
      { property: "og:description", content: "Fast, reliable car wash and auto detailing in Neepawa, Manitoba. Located at 141 Main Street West." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "3D'S Carwash - Neepawa, MB" },
      { name: "twitter:description", content: "Professional car wash & detailing. 141 Main Street West, Neepawa, MB." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AutoWash",
        name: "3D'S Carwash",
        image: "/og.jpg",
        address: {
          "@type": "PostalAddress",
          streetAddress: "141 Main Street West",
          addressLocality: "Neepawa",
          addressRegion: "MB",
          postalCode: "R0J1H0",
          addressCountry: "CA",
        },
        telephone: "+12044766788",
        priceRange: "$$",
        openingHours: "Mo-Su 07:00-21:00",
        url: "/",
      }),
    }],
  }),
});

function Index() {
  useLenis();
  return (
    <main className="relative bg-background text-foreground overflow-hidden">
      <Nav />
      <Hero />
      <Services />
      <HowItWorks />
      <Membership />
      <Trust />
      <Testimonials />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </main>
  );
}
