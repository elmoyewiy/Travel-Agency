import { CTA } from "./CTA";
import { Destinations } from "./destination";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Hero } from "./hero";
import { Navbar } from "./Navbar";
import { OfferSection } from "./OfferSection";
import { Testimonials } from "./testimonials";
import { TrustedPartners } from "./Trustedpartners";

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <TrustedPartners />
      <OfferSection />
      <Destinations />
      <Testimonials />
      <Gallery />
      <CTA />
      <Footer />
    </div>
  );
}
