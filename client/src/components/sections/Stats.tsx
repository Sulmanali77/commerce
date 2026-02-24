import { statsData } from "@/data/mockData";

export function Stats() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between w-full bg-[#f4f5f0] relative">
          {statsData.map((stat, i) => {
            const isHighlight = stat.highlight;
            // @ts-ignore
            const prefix = stat.prefix;

            return (
              <div
                key={i}
                className={`flex-1 flex flex-col items-center justify-center text-center w-full transition-transform duration-300 px-4 ${isHighlight
                    ? "bg-[#2f2f2f] text-white py-14 md:py-20 -my-8 z-10 shadow-lg"
                    : "py-10 text-dark-slate z-0"
                  }`}
              >
                {prefix && (
                  <span className="text-[15px] font-medium mb-3 text-dark-slate/90">
                    {prefix}
                  </span>
                )}

                <h3 className={`text-5xl md:text-[56px] font-display font-black leading-none mb-4 tracking-wide ${isHighlight ? "text-white" : ""}`}>
                  {stat.value}
                </h3>

                <p className={`text-[15px] font-medium whitespace-pre-line leading-snug ${isHighlight ? "text-gray-200" : "text-dark-slate/90"}`}>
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
