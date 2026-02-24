import { ArrowRight, Box } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-dark-slate flex items-center justify-center min-h-[90vh]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Unsplash warehouse logistics */}
        <img
          src="https://pixabay.com/get/g81ea57b8cc5956d41731572ff7468aa3a9e1fea2cb07a4ad6ef6959e9c3cbd606b225f2de038a9b4e81ab5a1fe36bef1738fd1d3e402780826c72897432805de_1280.jpg"
          alt="Warehouse distribution background"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-slate via-dark-slate/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-slate via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex items-center justify-center">
        <div className="max-w-3xl text-center">

          {/* Badge */}
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-orange-400 text-sm font-bold tracking-wide uppercase">Authorized Marketplace Distribution</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold leading-tight mb-6 text-white">
            <span className="text-primary block mb-2">Built to Protect</span>
            Your Brand
          </h1>

          {/* Paragraph */}
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl font-light mx-auto">
            We partner with leading brands to streamline their marketplace presence, eliminate unauthorized sellers, and drive sustainable growth across the e-commerce ecosystem.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-dark-slate font-bold h-14 px-8 rounded-full text-lg shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all group">
              Partner With Us
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white/20 text-white hover:bg-white hover:text-dark-slate h-14 px-8 rounded-full text-lg font-bold transition-all bg-transparent backdrop-blur-sm flex items-center justify-center">
              <Box className="ml-0 mr-2 w-5 h-5" />
              View Categories
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}