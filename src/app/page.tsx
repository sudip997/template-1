import { Bento } from "@/components/sections/Bento";
import { Cta } from "@/components/sections/Cta";
import { FAQ } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import { BrandLogos } from "@/components/sections/brand-logos";

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandLogos />
      <Bento />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Cta />
    </main>
  );
}
