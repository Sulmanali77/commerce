import { statsData } from "@/data/mockData";

export function Stats() {
  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className={`p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${stat.highlight
                  ? "bg-dark-slate text-white border-dark-slate shadow-xl"
                  : "bg-white text-dark-slate border-gray-100 shadow-sm hover:shadow-md"
                  }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${stat.highlight ? "bg-white/10 text-primary" : "bg-primary/10 text-primary"
                  }`}>
                  <Icon size={24} />
                </div>
                <h3 className={`text-4xl font-display font-extrabold mb-2 ${stat.highlight ? "text-white" : "text-dark-slate"}`}>
                  {stat.value}
                </h3>
                <p className={`font-medium text-sm md:text-base ${stat.highlight ? "text-gray-300" : "text-muted-foreground"}`}>
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
