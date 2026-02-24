import { brands } from "@/data/mockData";

export function Brands() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-10">
          Brands We Work With
        </h4>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, i) => (
            <div key={i} className="flex items-center gap-3 group cursor-default">
              <div className="w-12 h-12 rounded-lg bg-dark-slate flex items-center justify-center text-white font-display font-bold text-xl group-hover:bg-primary group-hover:text-dark-slate transition-colors">
                {brand.logo}
              </div>
              <span className="text-2xl font-display font-bold text-dark-slate">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
