import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { InfoBar } from "@/components/sections/InfoBar";
import { Stats } from "@/components/sections/Stats";
import { Protection } from "@/components/sections/Protection";
import { Brands } from "@/components/sections/Brands";
import { Categories } from "@/components/sections/Categories";
import { Products } from "@/components/sections/Products";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <InfoBar />
        <Stats />
        <Protection />
        <Brands />
        <Categories />
        <Products />
        <Process />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
