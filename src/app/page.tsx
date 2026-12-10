import { Bento } from "@/components/sections/Bento";
import { Comparison } from "@/components/sections/Comparison";
import { Cta } from "@/components/sections/Cta";
import { FAQ } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Numbers } from "@/components/sections/Numbers";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import { BrandLogos } from "@/components/sections/brand-logos";

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandLogos />
      <Bento />

      
=======
      <Numbers />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Cta />
    </main>
  );
}
