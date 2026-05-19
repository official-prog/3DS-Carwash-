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
      { title: "Cloud Car Wash — Premium Winnipeg Car Wash on St Mary's Rd" },
      { name: "description", content: "Premium automated car wash in Winnipeg, Manitoba. Express, Deluxe & Premium washes, spot-free rinse, and unlimited monthly memberships. Located at 1677 St Mary's Rd." },
      { name: "keywords", content: "Winnipeg Car Wash, Premium Car Wash Winnipeg, Automated Car Wash Manitoba, Express Car Wash, Spot-Free Car Wash, Unlimited Car Wash Plans, Luxury Car Wash Winnipeg, Fast Car Wash Near Me, St Mary's Rd Car Wash" },
      { property: "og:title", content: "Cloud Car Wash — Premium Winnipeg Car Wash" },
      { property: "og:description", content: "Fast, modern, premium vehicle cleaning designed for Winnipeg drivers who care about every detail." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Cloud Car Wash — Premium Winnipeg Car Wash" },
      { name: "twitter:description", content: "Experience the future of car wash. 1677 St Mary's Rd, Winnipeg." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AutoWash",
        name: "Cloud Car Wash",
        image: "/og.jpg",
        address: {
          "@type": "PostalAddress",
          streetAddress: "1677 St Mary's Rd",
          addressLocality: "Winnipeg",
          addressRegion: "MB",
          addressCountry: "CA",
        },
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
