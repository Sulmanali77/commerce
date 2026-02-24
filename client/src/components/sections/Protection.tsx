import { protectionFeatures } from "@/data/mockData";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card, CardContent } from "@/components/ui/card";

export function Protection() {
  return (
    <section className="pt-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="How We Protect Your Brand"
        />

        {/* Added the exact line you wanted - centered */}
        <p className="text-center text-gray-600 text-base md:text-lg leading-relaxed max-w-4xl mx-auto mb-12">
          Our distribution model is built to preserve pricing integrity, prevent unauthorized selling, and maintain long-term brand value.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {protectionFeatures.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Card
                key={i}
                className="border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group overflow-hidden bg-white rounded-2xl"
              >
                <CardContent className="p-8 relative z-10 flex flex-col items-center text-center">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 group-hover:-rotate-12 transition-transform duration-500">
                    <Icon size={120} />
                  </div>

                  <div className="mb-4">
                    <Icon size={40} className="text-dark-slate" />
                  </div>
                  <h4 className="text-xl font-bold mb-3 text-dark-slate leading-tight">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Full width green banner overlapping the bottom of the cards */}
      <div className="w-full bg-primary pt-32 pb-12 px-4 -mt-24 relative z-0">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <p className="text-[17px] md:text-xl font-bold text-dark-slate tracking-tight max-w-3xl mx-auto">
            We do not engage in price undercutting or unauthorized marketplace selling.
          </p>
        </div>
      </div>
    </section>
  );
}