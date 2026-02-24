import { processSteps } from "@/data/mockData";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Process() {
  return (
    <section className="pt-12 pb-24 bg-primary" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading - black color, single line */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-2">
          Our Brand Partnership Process
        </h2>

        {/* Sub-heading lorem text - grey color, below heading */}
        <p className="text-center text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-12">
          Process is simple, transparent, and designed to protect your brand value from day one — ensuring compliance, pricing integrity, and long-term growth.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-10 right-10 h-0.5 bg-dark-slate/10 z-0"></div>

          {processSteps.map((step, i) => (
            <div
              key={i}
              className="relative z-10 bg-white rounded-2xl p-8 shadow-xl shadow-black/5 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-primary border-4 border-white shadow-sm flex items-center justify-center text-dark-slate font-display font-black text-2xl mb-6 -mt-12 mx-auto lg:mx-0">
                {step.step}
              </div>
              <h3 className="text-xl font-bold text-dark-slate mb-4 text-center lg:text-left">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-center lg:text-left leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}